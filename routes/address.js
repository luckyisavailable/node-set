const express = require('express');
const Address = require('../models/Address');

const router = express.Router();

// GET /addresss/:id - Get address by UUID
router.get('/',  async (req, res) => {
  
  try {
    const categories = await Address.find().populate({
    path: 'user',                               // field name in table
    select: 'first_name last_name email -_id'   // include first_name, last_name, email; exclude _id
  });

  /*Populate with multiple tables
  .populate([
    { path: 'author', select: 'name' },
    { path: 'comments', select: 'text createdAt' }
  ]); */

    if (!categories) {
      return res.status(404).json({ msg: 'Address not found' });
    }

    res.json(categories);
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

// addresses
router.post('/', async (req, res) => {
  const { user,full_name,phone,street,city,state,postal_code,country,type,is_default} = req.body;

  try {
    const existingAddress = await Address.findOne({ full_name });
    if (existingAddress) return res.status(400).json({ msg: 'Address already exists' });

    const address = new Address({ user,full_name,phone,street,city,state,postal_code,country,type,is_default });

    const data=await address.save();
    res.status(200).json({message: 'Address created successfully', address: data });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});


module.exports = router;