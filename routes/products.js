const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

// GET /products/:id - Get product by UUID
router.get('/',  async (req, res) => {
  
  try {
    const products = await Product.find();

    if (!products) {
      return res.status(404).json({ msg: 'Product not found' });
    }

    res.json(products);
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

// products
router.post('/', async (req, res) => {
  const { title,sku,description,price,sale_price} = req.body;

  try {
    const existingCategory = await Product.findOne({ title });
    if (existingCategory) return res.status(400).json({ msg: 'Product already exists' });

    const slug = title.replace(" ","_").toLowerCase();
    const product = new Product({ title,slug,sku,description,price,sale_price });

    const data=await product.save();
    res.status(200).json({message: 'Product created successfully', product: data });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});


module.exports = router;