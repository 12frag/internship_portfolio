const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  level: { type: Number, min: 1, max: 100, default: 70 }
}, { timestamps: true });

module.exports = mongoose.model('Skill', skillSchema);

