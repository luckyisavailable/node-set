const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    addresses:[{type:mongoose.Schema.Types.ObjectId, ref:'Address', required:false}],
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    profile_image: { type: String },
    is_email_verified: { type: Boolean, default: false },
    is_phone_verified: { type: Boolean, default: false },
    is_admin: { type: Boolean, default: false },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    gender: { type: String, default:"male" },
    age: { type: Number, default:0 },
    city: { type: String, default:'' },
    state: { type: String, default:'' },
    status: { type: Boolean, default: false },
    current_balance: { type: Number, default: 0.00 }, 
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', userSchema);

//owner: mongoose.Schema.Types.ObjectId