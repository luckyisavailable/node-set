const express = require('express');
const Order = require('../models/Order');

const router = express.Router();

// GET /orders/:id - Get order by UUID
router.get('/',  async (req, res) => {
  
  try {
    const orders = await Order.find();

    if (!orders) {
      return res.status(404).json({ msg: 'Order not found' });
    }

    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

// orders
router.post('/', async (req, res) => {
  const {user_id,product_id,quantity,price,currency,payment_method,payment_id,payment_status,sub_total,discount,tax,total,status,paid_at} = req.body;

  try {

    const order = new Order({ user_id,product_id,quantity,price,currency,payment_method,payment_id,payment_status,sub_total,discount,tax,total,status,paid_at });

    const data=await order.save();
    res.status(200).json({message: 'Order created successfully', order: data });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});


module.exports = router;