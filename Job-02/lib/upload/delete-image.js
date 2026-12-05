const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const Post = require('../../models/Post');
const Content = require('../../models/Content');
const { deleteImage } = require('../utils/cloudinary');

let isConnected = false;

async function connectDB() {
  if (isConnected) return;
  await mongoose.connect(process.env.MONGODB_URI);
  isConnected = true;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  const { publicId } = req.body;

  if (!publicId) {
    return res.status(400).json({ error: 'publicId is required' });
  }

  try {
    await connectDB();

    // Never delete an image that a post still shows.
    if (await Post.exists({ $or: [{ 'coverImage.publicId': publicId }, { 'images.publicId': publicId }] })) {
      return res.status(409).json({ error: 'Image is used by a post' });
    }

    // Or a photo that the client feedback shows.
    if (await Content.exists({ 'items.photo.publicId': publicId })) {
      return res.status(409).json({ error: 'Image is used by client feedback' });
    }

    const result = await deleteImage(publicId);
    return res.status(200).json({ success: true, result });
  } catch (err) {
    console.error('Delete image error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
};