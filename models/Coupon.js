const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String
  },
  discount_type: {
    type: String,
    enum: ['percentage', 'fixed'],
    required: true
  },
  discount_value: {
    type: Number,
    required: true
  },
  max_discount: {
    type: Number,
    default: 0
  },
  min_order_value: {
    type: Number,
    default: 0
  },
  usage_limit: {
    type: Number,
    default: 0
  },
  usage_count: {
    type: Number,
    default: 0
  },
  user_limit: {
    type: Number,
    default: 0
  },
  applicable_users: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  applicable_products: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  start_date: {
    type: Date,
    default: null
  },
  end_date: {
    type: Date,
    default: null
  },
  is_active: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

const Coupon = mongoose.model('Coupon', couponSchema);
module.exports = Coupon;
