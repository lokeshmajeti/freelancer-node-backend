const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['client', 'freelancer'], required: true },
  skills: [{ type: String }], // e.g., ['React', 'Python', 'Figma'] - important for the AI matching later
  bio: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);