const express = require('express');
const Coupon = require('../models/Coupon');

const router = express.Router();

// GET /coupons/:id - Get coupon by UUID
router.get('/',  async (req, res) => {
  
  try {
    const categories = await Coupon.find();

    if (!categories) {
      return res.status(404).json({ msg: 'Coupon not found' });
    }

    res.json(categories);
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

// Categories
router.post('/', async (req, res) => {
  const { code,description,discount_type,discount_value,max_discount,min_order_value} = req.body;

  try {
    const existingCoupon = await Coupon.findOne({ code });
    if (existingCoupon) return res.status(400).json({ msg: 'Coupon already exists' });

    const coupon = new Coupon({ code,description,discount_type,discount_value,max_discount,min_order_value });

    const data=await coupon.save();
    res.status(200).json({message: 'Coupon created successfully', coupon: data });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});


module.exports = router;