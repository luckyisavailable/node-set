const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    title: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    sku: { type: String, unique: true },
    description: { type: String, default:null },
    price: { type: Number, default: 0},
    sale_price: { type: Number, default: 0},
    product_image: { type: String, default:null},
    status: { type: Boolean, default: false },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Product', productSchema);

//owner: mongoose.Schema.Types.ObjectId