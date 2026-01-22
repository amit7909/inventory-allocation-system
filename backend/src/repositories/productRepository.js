const Product = require('../models/Product');

class ProductRepository {
  /**
   * ATOMIC UPDATE: This is the critical part for concurrency.
   * We attempt to find a product that has ENOUGH stock and decrease it immediately.
   * If stock is insufficient, the query will simply modify 0 documents.
   */
  async deductStock(productId, quantity) {
    const result = await Product.updateOne(
      { 
        _id: productId, 
        stock: { $gte: quantity } // Condition: Stock must be greater or equal to requested quantity
      },
      { 
        $inc: { stock: -quantity } // Atomic Operation: Decrease stock
      }
    );
    
    // Returns true if a document was modified (stock deducted successfully)
    // Returns false if no document matched (insufficient stock or invalid ID)
    return result.modifiedCount > 0;
  }

  async findProductById(productId) {
    return await Product.findById(productId);
  }
}

module.exports = new ProductRepository();