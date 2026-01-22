const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// STRICT RULE: Only one endpoint allowed
router.post('/order', orderController.placeOrder);

module.exports = router;