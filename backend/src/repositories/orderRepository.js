const Order = require('../models/Order');

class OrderRepository {
  async createOrder(orderData) {
    const order = new Order(orderData);
    return await order.save();
  }
}

module.exports = new OrderRepository();