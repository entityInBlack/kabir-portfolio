// /api/content?kind=services|clients|skills|testimonials
// GET reads a list. PUT (admin only) saves the whole list: add, edit, delete and order.
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const Content = require('../models/Content');
const Post = require('../models/Post');
const { contentFields, isKind, publicItems, photoIds } = require('../lib/contentFields');
const { deleteImage } = require('../lib/utils/cloudinary');

let isConnected = false;

async function connectDB() {
  if (isConnected) return;
  await mongoose.connect(process.env.MONGODB_URI);
  isConnected = true;
}

function validToken(authHeader) {
  if (!authHeader.startsWith('Bearer ')) return false;
  try {
    jwt.verify(authHeader.split(' ')[1], process.env.JWT_SECRET);
    return true;
  } catch (err) {
    return false;
  }
}

// Deletes the photos that the saved list no longer uses. A failure only leaves the
// photo in Cloudinary, so it does not undo the save.
async function deleteUnused(before, after) {
  const kept = new Set(photoIds(after));
  for (const publicId of photoIds(before).filter((id) => !kept.has(id))) {
    try {
      const inPost = await Post.exists({ $or: [{ 'coverImage.publicId': publicId }, { 'images.publicId': publicId }] });
      if (!inPost) await deleteImage(publicId);
    } catch (err) {
      console.error('Cloudinary cleanup failed for', publicId, err);
    }
  }
}

module.exports = async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'PUT') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { kind } = req.query;
  if (!isKind(kind)) {
    return res.status(400).json({ error: 'Unknown content' });
  }

  const authHeader = req.headers.authorization;
  const isAdmin = !!authHeader && validToken(authHeader);

  // A wrong or old login is refused, so that the admin never gets a list without drafts.
  if ((authHeader || req.method === 'PUT') && !isAdmin) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  let items;
  if (req.method === 'PUT') {
    const checked = contentFields(kind, req.body?.items);
    if (checked.error) {
      return res.status(400).json({ error: checked.error });
    }
    items = checked.items;
  }

  try {
    await connectDB();

    if (req.method === 'PUT') {
      // Gives back the list as it was before this save.
      const before = await Content.findOneAndUpdate({ kind }, { items }, { upsert: true, runValidators: true });
      await deleteUnused(before?.items, items);
      return res.status(200).json({ items });
    }

    const found = await Content.findOne({ kind }).lean();
    // null: not in the database yet, so the website shows its built-in text.
    if (!found) return res.status(200).json({ items: null });

    return res.status(200).json({ items: isAdmin ? found.items : publicItems(found.items) });
  } catch (err) {
    console.error('Content error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
};
