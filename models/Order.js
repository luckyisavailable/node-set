const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user_id: { type: Number, required: true },
    product_id: { type: Number, required: true},
    quantity: { type: Number, required: true},
    price: { type: Number,required: true},
    currency: { type: String, default:'inr' },
    payment_method: { type: String, default: 'cod'},
    payment_id: { type: String, default: null},
    payment_status: { type: Boolean, default: false},
    sub_total: { type: Number, default: 0},
    discount: { type: Number, default: 0},
    tax: { type: Number, default: 0},
    total: { type: Number, default:0 },
    status: { type: Boolean, default: false },
    paid_at: { type: Date, default: null },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Order', orderSchema);

//owner: mongoose.Schema.Types.ObjectId
