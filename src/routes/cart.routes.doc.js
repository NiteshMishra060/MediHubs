const express = require('express');
const router = express.Router();
const { addToCart, getCartItems, removeFromCart } = require('../controllers/cart/cart.controller');

/**
 * @swagger
 * /cart/add-cart:
 *   post:
 *     summary: Add product to cart
 *     tags: [Cart]
 *     description: Add a product to a user's cart or increase the quantity if it already exists in the cart.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 64e1f7e4f1d4a5a123456789
 *               productId:
 *                 type: string
 *                 example: 64e1f8a1b2c3d4e567890123
 *               quantity:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       201:
 *         description: Product added to cart successfully
 *       400:
 *         description: Missing required fields
 *       404:
 *         description: Product not found
 *       500:
 *         description: Server error
 */
router.post('/cart/add-cart', addToCart);



/**
 * @swagger
 * /cart/get-cart:
 *   get:
 *     summary: Get all cart items for a user
 *     tags: [Cart]
 *     parameters:
 *       - in: query
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the user
 *     responses:
 *       200:
 *         description: Successfully fetched cart items
 *       400:
 *         description: User ID is required
 *       404:
 *         description: No items found in cart
 *       500:
 *         description: Server error
 */
router.get('/cart/get-cart', getCartItems);


/**
 * @swagger
 * /cart/{id}:
 *   delete:
 *     summary: Remove a product from the cart
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The cart item ID
 *     responses:
 *       200:
 *         description: Item removed from cart successfully
 *       404:
 *         description: Cart item not found
 *       500:
 *         description: Server error
 */
router.delete('/cart/:id', removeFromCart);

module.exports = router;
