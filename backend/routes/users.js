const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Middleware to protect routes (mock version, ideally use JWT middleware)
const authMiddleware = require('../middleware/auth');

// Get all users (for testing)
router.get('/', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Search users by city or gymName
router.get('/search', async (req, res) => {
  const { city, gymName } = req.query;

  try {
    let query = {};
    if (city) query.city = { $regex: new RegExp(city, 'i') };
    if (gymName) query.gymName = { $regex: new RegExp(gymName, 'i') };

    const users = await User.find(query).select('-password');
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
