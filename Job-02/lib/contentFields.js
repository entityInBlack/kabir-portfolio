// Checks and cleans the services, clients, skills and client feedback sent by the admin.
// This file stays outside api/, because Vercel turns every file in api/ into a function.
const crypto = require('crypto');

const MAX_ITEMS = 30;
const MAX_FEATURES = 12;
const MAX_FEATURE_LENGTH = 150;

// The text fields of each list: [name, label, longest allowed, optional]. The rest are required.
const ICON = ['icon', 'Icon', 16];
const NAME = ['name', 'Name', 80];
const TEXT_FIELDS = {
  services: [ICON, NAME, ['line', 'Short line', 200], ['details', 'Full description', 1000]],
  clients: [ICON, NAME, ['work', 'Work done', 120]],
  skills: [ICON, NAME],
  testimonials: [['text', 'Feedback text', 600], NAME, ['from', 'Company or title', 120, true]],
};

// Lists whose entries can be a draft.
const HAS_DRAFTS = ['services', 'testimonials'];

// An uploaded photo, or one of the website's own pictures.
const PHOTO_ADDRESS = /^(https:\/\/|\/images\/|data:image\/)/;

const isKind = (kind) => Object.prototype.hasOwnProperty.call(TEXT_FIELDS, kind);

// Returns { error } or { item }.
function cleanItem(kind, source) {
  if (!source || typeof source !== 'object') return { error: 'Every entry must be an object' };

  const id = typeof source.id === 'string' && /^[\w-]{1,40}$/.test(source.id)
    ? source.id
    : crypto.randomUUID();
  const item = { id };

  for (const [field, label, longest, optional] of TEXT_FIELDS[kind]) {
    const value = typeof source[field] === 'string' ? source[field].trim() : '';
    if (!value && !optional) return { error: `${label} is required` };
    if (value.length > longest) return { error: `${label} can have at most ${longest} characters` };
    item[field] = value;
  }

  if (kind === 'services') {
    const { features = [] } = source;
    if (!Array.isArray(features) || !features.every((feature) => typeof feature === 'string')) {
      return { error: 'Features must be a list of lines' };
    }
    const lines = features.map((feature) => feature.trim()).filter(Boolean);
    if (lines.length > MAX_FEATURES) return { error: `At most ${MAX_FEATURES} features are allowed` };
    if (lines.some((line) => line.length > MAX_FEATURE_LENGTH)) {
      return { error: `Each feature can have at most ${MAX_FEATURE_LENGTH} characters` };
    }
    item.features = lines;
  }

  if (HAS_DRAFTS.includes(kind)) item.published = source.published === true;

  if (kind === 'testimonials' && source.photo) {
    const { url, publicId } = source.photo;
    if (typeof url !== 'string' || !PHOTO_ADDRESS.test(url)) return { error: 'The photo address is not valid' };
    item.photo = typeof publicId === 'string' && publicId ? { url, publicId } : { url };
  }

  if (kind === 'skills') {
    const { level } = source;
    if (!Number.isInteger(level) || level < 0 || level > 100) {
      return { error: 'Level must be a whole number from 0 to 100' };
    }
    item.level = level;
  }

  return { item };
}

// Returns { error } or { items }. The order of the list is the order on the website.
function contentFields(kind, list) {
  if (!isKind(kind)) return { error: 'Unknown content' };
  if (!Array.isArray(list)) return { error: 'Items must be a list' };
  if (list.length > MAX_ITEMS) return { error: `At most ${MAX_ITEMS} entries are allowed` };

  const items = [];
  const ids = new Set();
  for (const source of list) {
    const { item, error } = cleanItem(kind, source);
    if (error) return { error };
    if (ids.has(item.id)) item.id = crypto.randomUUID();
    ids.add(item.id);
    items.push(item);
  }
  return { items };
}

// What visitors may see: drafts are left out.
const publicItems = (items) => items.filter((item) => item.published !== false);

// The Cloudinary ids of the uploaded photos in a list.
const photoIds = (items) => (items || []).map((item) => item.photo?.publicId).filter(Boolean);

module.exports = { contentFields, isKind, publicItems, photoIds };
