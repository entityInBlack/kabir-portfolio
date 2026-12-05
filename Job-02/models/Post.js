const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    type: { type: String, enum: ['project', 'blog'], required: true },
    excerpt: { type: String },
    content: { type: String },
    coverImage: {
      url: { type: String },
      publicId: { type: String },
    },
    published: { type: Boolean, default: false },
    // Project fields. "images" replaces "coverImage", which only older projects have.
    liveUrl: { type: String },
    githubUrl: { type: String },
    tags: [{ type: String }],
    images: [{ _id: false, url: { type: String }, publicId: { type: String } }],
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

// Auto-generate slug from title ONLY on first creation.
// Once a slug exists, it stays fixed even if the title is edited later —
// this keeps public URLs stable. Intentional slug changes would need a
// separate "Edit Slug" feature (not yet built).
PostSchema.pre('validate', async function (next) {
  if (this.slug) {
    return next();
  }

  const baseSlug = slugify(this.title);
  let candidateSlug = baseSlug;
  let suffix = 2;

  while (
    await this.constructor.findOne({
      slug: candidateSlug,
      _id: { $ne: this._id },
    })
  ) {
    candidateSlug = `${baseSlug}-${suffix}`;
    suffix++;
  }

  this.slug = candidateSlug;
  next();
});

const existing = mongoose.models.Post;
module.exports = existing || mongoose.model('Post', PostSchema);