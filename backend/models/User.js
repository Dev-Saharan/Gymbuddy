const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  city: { type: String, required: true },
  gymName: { type: String, required: true },
  bio: { type: String, default: '' },
  avatarUrl: { type: String, default: 'https://via.placeholder.com/150' },
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
