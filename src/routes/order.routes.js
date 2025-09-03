const express = require('express');
const router = express.Router();
const { placeOrder, getOrderHistory } = require('../controllers/order/order.controller');

router.post('/orders/place-order', placeOrder);
router.get('/orders/get-history', getOrderHistory);

module.exports = router;