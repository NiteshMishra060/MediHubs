const express = require('express');
const router = express.Router();
const { placeOrder, getOrderHistory } = require('../controllers/order/order.controller');
/**
 * @swagger
 * /orders/place-order:
 *   post:
 *     summary: Place a new order
 *     description: Creates a new order for the authenticated user with the provided order details.
 *     tags: [Orders]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - items
 *               - totalAmount
 *               - shippingAddress
 *             properties:
 *               userId:
 *                 type: string
 *                 example: "66c9779fa2e2a41b2ce55a91"
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - productId
 *                     - quantity
 *                   properties:
 *                     productId:
 *                       type: string
 *                       example: "66c97a36e2f245b3f5c2a4b0"
 *                     quantity:
 *                       type: integer
 *                       example: 2
 *               totalAmount:
 *                 type: number
 *                 example: 1200
 *               shippingAddress:
 *                 type: string
 *                 example: "123 Main Street, Delhi, India"
 *     responses:
 *       201:
 *         description: Order placed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Order placed successfully"
 *                 order:
 *                   type: object
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post('/orders/place-order', placeOrder);



/**
 * @swagger
 * /orders/get-history:
 *   get:
 *     summary: Get order history
 *     description: Fetch all orders for the authenticated user.
 *     tags: [Orders]
 *     parameters:
 *       - in: query
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the user whose order history you want to fetch.
 *     responses:
 *       200:
 *         description: Successfully fetched order history
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 count:
 *                   type: integer
 *                   example: 3
 *                 orders:
 *                   type: array
 *                   items:
 *                     type: object
 *       404:
 *         description: No orders found for the given user
 *       500:
 *         description: Server error
 */

router.get('/orders/get-history', getOrderHistory);


 module.exports = router;










// // const express = require('express');
// // const router = express.Router();
// const {
//   placeOrder,
//   getOrderById,
//   getUserOrders,
//   getAllOrders,
//   getOrdersByStatus,
//   updateOrderStatus,
//   cancelOrder
// } = require('../controllers/order/order.controller');
// // const { placeOrder, getOrderHistory } = require('../controllers/order/order.controller');

// /**
//  * @swagger
//  * tags:
//  *   name: Orders
//  *   description: Order management & tracking
//  */

// /**
//  * @swagger
//  * components:
//  *   schemas:
//  *     OrderItem:
//  *       type: object
//  *       required: [productId, quantity]
//  *       properties:
//  *         productId:
//  *           type: string
//  *           example: "689ee33ff9a91706a6c6a46c"
//  *         quantity:
//  *           type: integer
//  *           example: 2
//  *     PlaceOrderRequest:
//  *       type: object
//  *       required: [userId, products, totalAmount, shippingAddress]
//  *       properties:
//  *         userId:
//  *           type: string
//  *           example: "68a00fb603ac4671302a1a52"
//  *         products:
//  *           type: array
//  *           items:
//  *             $ref: '#/components/schemas/OrderItem'
//  *         totalAmount:
//  *           type: number
//  *           example: 1200
//  *         shippingAddress:
//  *           type: string
//  *           example: "123 Main Street, Delhi, India"
//  *     UpdateOrderStatusRequest:
//  *       type: object
//  *       required: [status]
//  *       properties:
//  *         status:
//  *           type: string
//  *           enum: [pending, processing, shipped, delivered, cancelled]
//  *           example: shipped
//  */

// /**
//  * @swagger
//  * /api/v1/orders:
//  *   post:
//  *     summary: Place a new order
//  *     tags: [Orders]
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             $ref: '#/components/schemas/PlaceOrderRequest'
//  *     responses:
//  *       201:
//  *         description: Order placed successfully
//  *       400:
//  *         description: Missing or invalid fields
//  *       500:
//  *         description: Server error
//  *   get:
//  *     summary: Get all orders (admin)
//  *     tags: [Orders]
//  *     responses:
//  *       200:
//  *         description: List of all orders
//  *       500:
//  *         description: Server error
//  */
// router.post('/orders', placeOrder);
// router.get('/orders', getAllOrders);

// /**
//  * @swagger
//  * /api/v1/orders/{id}:
//  *   get:
//  *     summary: Get order by ID
//  *     tags: [Orders]
//  *     parameters:
//  *       - in: path
//  *         name: id
//  *         schema:
//  *           type: string
//  *         required: true
//  *         description: Order ID
//  *     responses:
//  *       200:
//  *         description: Order details
//  *       404:
//  *         description: Order not found
//  *       500:
//  *         description: Server error
//  *   delete:
//  *     summary: Cancel an order (only if not shipped/delivered)
//  *     tags: [Orders]
//  *     parameters:
//  *       - in: path
//  *         name: id
//  *         schema:
//  *           type: string
//  *         required: true
//  *         description: Order ID
//  *     responses:
//  *       200:
//  *         description: Order cancelled
//  *       400:
//  *         description: Order cannot be cancelled at this stage
//  *       404:
//  *         description: Order not found
//  *       500:
//  *         description: Server error
//  */
// router.get('/orders/:id', getOrderById);
// router.delete('/orders/:id', cancelOrder);

// /**
//  * @swagger
//  * /api/v1/orders/user/{userId}:
//  *   get:
//  *     summary: Get order history for a user
//  *     tags: [Orders]
//  *     parameters:
//  *       - in: path
//  *         name: userId
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: User ID
//  *     responses:
//  *       200:
//  *         description: Orders list
//  *       500:
//  *         description: Server error
//  */
// router.get('/orders/user/:userId', getUserOrders);

// /**
//  * @swagger
//  * /api/v1/orders/status/{status}:
//  *   get:
//  *     summary: Get orders by status (admin)
//  *     tags: [Orders]
//  *     parameters:
//  *       - in: path
//  *         name: status
//  *         required: true
//  *         schema:
//  *           type: string
//  *           enum: [pending, processing, shipped, delivered, cancelled]
//  *         description: Filter by status
//  *     responses:
//  *       200:
//  *         description: Orders filtered by status
//  *       400:
//  *         description: Invalid status
//  *       500:
//  *         description: Server error
//  */
// router.get('/orders/status/:status', getOrdersByStatus);

// /**
//  * @swagger
//  * /api/v1/orders/{id}/status:
//  *   put:
//  *     summary: Update order status (admin/staff)
//  *     tags: [Orders]
//  *     parameters:
//  *       - in: path
//  *         name: id
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: Order ID
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             $ref: '#/components/schemas/UpdateOrderStatusRequest'
//  *     responses:
//  *       200:
//  *         description: Order status updated
//  *       400:
//  *         description: Invalid status
//  *       404:
//  *         description: Order not found
//  *       500:
//  *         description: Server error
//  */
// router.put('/orders/:id/status', updateOrderStatus);

// module.exports = router;
