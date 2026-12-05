const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const Post = require('../../models/Post');
const { projectFields } = require('../../lib/projectFields');


// Reuse connection across invocations (serverless best practice)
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

  const { title, type = 'project', excerpt, content, published } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  if (type !== 'project' && type !== 'blog') {
    return res.status(400).json({ error: 'Type must be "project" or "blog"' });
  }

  const { fields, error } = projectFields(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  try {
    await connectDB();

    const post = new Post({
      title,
      type,
      excerpt,
      content,
      published: published || false,
      ...fields,
    });

    await post.save();

    return res.status(200).json({ post });
  } catch (err) {
    console.error('Create post error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
};