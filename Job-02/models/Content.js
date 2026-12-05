const mongoose = require('mongoose');

// One document per list: "services", "clients", "skills" and "testimonials" (client
// feedback). "items" is kept in website order. A list without a document has not been put into the database yet.
const ContentSchema = new mongoose.Schema(
  {
    kind: { type: String, enum: ['services', 'clients', 'skills', 'testimonials'], required: true, unique: true },
    items: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Content || mongoose.model('Content', ContentSchema);
