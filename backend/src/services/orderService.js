const productRepo = require('../repositories/productRepository');
const orderRepo = require('../repositories/orderRepository');

class OrderService {
  async placeOrder({ productId, quantity }) {
    // 1. Basic Validation
    if (!productId || !quantity) {
      throw new Error('Product ID and Quantity are required');
    }
    if (quantity <= 0) {
      throw new Error('Quantity must be greater than zero');
    }

    // 2. Validate Product Existence (Optional check, but good for UX)
    const product = await productRepo.findProductById(productId);
    if (!product) {
      throw new Error('Product not found');
    }

    // 3. ATOMIC STOCK DEDUCTION (The Concurrency Handler)
    // We try to deduct stock. If it returns false, it means stock was insufficient
    // or another request took the last item milliseconds ago.
    const isStockDeducted = await productRepo.deductStock(productId, quantity);

    if (!isStockDeducted) {
      throw new Error('Insufficient stock or concurrency conflict');
    }

    // 4. Create Order Record
    // If we reached here, stock is already safely deducted.
    const order = await orderRepo.createOrder({
      productId,
      quantity,
      status: 'confirmed'
    });

    return {
      message: 'Order placed successfully',
      orderId: order._id,
      remainingStock: product.stock - quantity // Approximation for UI
    };
  }
}

module.exports = new OrderService();