const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: { type: String, required: true },
  bio: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  location: String,
  github: String,
  linkedin: String,
  resume: String,
  photo: String
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);

