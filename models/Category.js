const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    title: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, default:null },
    parent_id: { type: Number, default: 0},
    category_image: { type: String, default:null},
    status: { type: Boolean, default: false },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Category', categorySchema);

//owner: mongoose.Schema.Types.ObjectId