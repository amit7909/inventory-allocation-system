// Run this script once: node seed.js
const mongoose = require('mongoose');
const Product = require('./src/models/Product');
require('dotenv').config();

const seedData = async () => {
  try {
    // Connect explicitly for seeding
    await mongoose.connect('mongodb://localhost:27017/inventory_system');
    
    // Clear existing products
    await Product.deleteMany({});

    // Create a Test Product with Stock 5 (to test the edge case)
    const product = new Product({
      name: 'Test Widget',
      stock: 5 // Crucial for the "Logic Edge Case" test
    });

    await product.save();
    console.log('Seed Product Created:', product);
    console.log('COPY THIS ID for your test:', product._id);
    
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();