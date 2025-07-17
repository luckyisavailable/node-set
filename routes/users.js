const express = require('express');
const bcrypt = require('bcrypt');
const authMiddleware = require('../middleware/auth');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// GET /users/:id - Get user by UUID
router.get('/users/:id',authMiddleware, async (req, res) => {
  const id = req.params.id;

  try {
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    res.json({
      _id: user._id,
      username: user.username,
      phone: user.phone,
      email: user.email,
      gender: user.gender,
      age: user.age,
      is_email_verified: user.is_email_verified,
      is_phone_verified: user.is_phone_verified,
      current_balance: user.current_balance,
      status: user.status,
      created_at: user.created_at,
      updated_at: user.updated_at
    });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

module.exports = router;
