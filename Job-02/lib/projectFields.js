// Checks and cleans the project fields sent by the admin. Used by create.js and update.js.
// This file stays outside api/, because Vercel turns every file in api/ into a function.
const MAX_IMAGES = 8;
const MAX_TAGS = 10;
const MAX_TAG_LENGTH = 30;

const isText = (value) => typeof value === 'string' && value !== '';

// Returns { error } or { fields }. A field that was not sent is not in "fields".
function projectFields(body) {
  const fields = {};
  const { images, tags, featured } = body;

  if (images !== undefined) {
    if (!Array.isArray(images)) return { error: 'Images must be a list' };
    if (images.length > MAX_IMAGES) return { error: `At most ${MAX_IMAGES} images are allowed` };
    if (!images.every((image) => image && isText(image.url) && isText(image.publicId))) {
      return { error: 'Every image needs a url and a publicId' };
    }
    fields.images = images.map(({ url, publicId }) => ({ url, publicId }));
  }

  if (tags !== undefined) {
    if (!Array.isArray(tags) || !tags.every((tag) => typeof tag === 'string')) {
      return { error: 'Tags must be a list of words' };
    }
    if (tags.length > MAX_TAGS) return { error: `At most ${MAX_TAGS} tags are allowed` };
    const trimmed = tags.map((tag) => tag.trim());
    if (trimmed.some((tag) => !tag)) return { error: 'Tags cannot be empty' };
    if (trimmed.some((tag) => tag.length > MAX_TAG_LENGTH)) {
      return { error: `Each tag can have at most ${MAX_TAG_LENGTH} characters` };
    }
    fields.tags = trimmed;
  }

  for (const [name, label] of [['liveUrl', 'Live link'], ['githubUrl', 'GitHub link']]) {
    const value = body[name];
    if (value === undefined) continue;
    if (typeof value !== 'string' || (value.trim() && !/^https?:\/\//i.test(value.trim()))) {
      return { error: `${label} must start with http:// or https://` };
    }
    fields[name] = value.trim();
  }

  if (featured !== undefined) fields.featured = featured === true;

  return { fields };
}

// The Cloudinary ids of all images of a post, from "images" and the older "coverImage".
function imageIds(post) {
  const ids = [post?.coverImage?.publicId, ...(post?.images || []).map((image) => image.publicId)];
  return [...new Set(ids.filter(Boolean))];
}

module.exports = { projectFields, imageIds };
