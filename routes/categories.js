const express = require('express');
const Category = require('../models/Category');

const router = express.Router();

// GET /categories/:id - Get category by UUID
router.get('/',  async (req, res) => {
  
  try {
    const categories = await Category.find();

    if (!categories) {
      return res.status(404).json({ msg: 'Category not found' });
    }

    res.json(categories);
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

// Categories
router.post('/', async (req, res) => {
  const { title,sku,description,parent_id} = req.body;

  try {
    const existingCategory = await Category.findOne({ title });
    if (existingCategory) return res.status(400).json({ msg: 'Category already exists' });

    const slug = title.replace(" ","_").toLowerCase();
    const category = new Category({ title,slug,sku,description,parent_id });

    const data=await category.save();
    res.status(200).json({message: 'Category created successfully', category: data });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});


module.exports = router;