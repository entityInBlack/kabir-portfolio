const mongoose = require('mongoose');

// One document per list: "services", "clients" and "skills". "items" is kept in website
// order. A list without a document has not been put into the database yet.
const ContentSchema = new mongoose.Schema(
  {
    kind: { type: String, enum: ['services', 'clients', 'skills'], required: true, unique: true },
    items: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Content || mongoose.model('Content', ContentSchema);
