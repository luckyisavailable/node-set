const express = require('express');
const bcrypt = require('bcrypt');
const authMiddleware = require('../middleware/auth');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const multer = require('multer');
const path = require('path');

const router = express.Router();

// GET /users/:id - Get user by UUID
router.get('/users', authMiddleware, async (req, res) => {
  const id = req.params.id;

  try {
    const users = await User.find();

    if (!users) {
      return res.status(404).json({ msg: 'User not found' });
    }

    res.json({users});
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});



// GET /users/:id - Get user by UUID
router.get('/users/:id', authMiddleware, async (req, res) => {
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
      profile_image: user.profile_image,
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



/** Profile image upload  */
// Storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // folder to save
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, `user_${Date.now()}${ext}`); // unique file name
  }
});
const upload = multer({ storage: storage });
// POST route for image upload
router.post('/users/upload/:id', authMiddleware, upload.single('profileImage'), async (req, res) => {
  const userId = req.params.id;
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
  //res.status(200).json({ message: 'Upload successful', imageUrl });
  try {
    const user = await User.findByIdAndUpdate(
      userId,
      { profile_image: imageUrl },
      { new: true }
    );
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({
      message: 'Upload successful and user updated',
      user
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;