const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  stock: { 
    type: Number, 
    required: true, 
    min: 0 // CRITICAL: Prevents negative stock at database level
  }
});

module.exports = mongoose.model('Product', productSchema);