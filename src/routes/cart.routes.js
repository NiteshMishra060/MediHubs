const express = require('express');
const router = express.Router();
const { addToCart,getCartItems,removeFromCart } = require('../controllers/cart/cart.controller');

router.post('/cart/add-cart', addToCart);
router.get('/cart/get-cart', getCartItems);
router.delete('/cart/:id', removeFromCart);

module.exports = router;