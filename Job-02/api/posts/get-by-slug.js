const mongoose = require('mongoose');
const Post = require('../../models/Post');

let isConnected = false;

async function connectDB() {
  if (isConnected) return;
  await mongoose.connect(process.env.MONGODB_URI);
  isConnected = true;
}

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { slug, type } = req.query;

  if (!slug) {
    return res.status(400).json({ error: 'Slug is required' });
  }

  if (!type) {
    return res.status(400).json({ error: 'Type is required' });
  }

  try {
    await connectDB();

    const post = await Post.findOne({ slug: slug, type: type, published: true });

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    return res.status(200).json({ post });
  } catch (err) {
    console.error('Get post by slug error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
};