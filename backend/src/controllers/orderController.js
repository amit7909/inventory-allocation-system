const orderService = require('../services/orderService');

class OrderController {
  async placeOrder(req, res) {
    try {
      // The controller just delegates the work to the Service
      const result = await orderService.placeOrder(req.body);
      
      // Success Response
      res.status(200).json({
        success: true,
        data: result
      });
    } catch (error) {
      // Error Handling: Distinguish between "Bad Request" and "Server Error"
      // If the error message is one of our known logical errors, send 400.
      if (error.message === 'Product not found' || error.message.includes('Insufficient stock')) {
        res.status(400).json({ success: false, message: error.message });
      } else {
        console.error(error); // Log internal errors
        res.status(500).json({ success: false, message: 'Internal Server Error' });
      }
    }
  }
}

module.exports = new OrderController();