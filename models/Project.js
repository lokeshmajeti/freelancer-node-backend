const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  budget: { type: Number, required: true },
  skillsRequired: [{ type: String }],
  status: { type: String, enum: ['open', 'in-progress', 'completed'], default: 'open' }
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);