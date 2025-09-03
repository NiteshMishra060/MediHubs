const Order = require('../../models/product/order.model');
const placeOrder = async (req, res) => {
    try {
        const { userId, items, totalAmount, shippingAddress } = req.body;

        if (!userId || !items || !items.length || !totalAmount || !shippingAddress) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const newOrder = await Order.create({
            userId,
            products: items, // map items to products
            totalAmount,
            shippingAddress
        });

        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order: newOrder
        });

    } catch (error) {
        console.error("Error placing order:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};



// Get all orders for a specific user
const getOrderHistory = async (req, res) => {
    try {
        const { userId } = req.query;

        if (!userId) {
            return res.status(400).json({ success: false, message: "User ID is required" });
        }

        const orders = await Order.find({ userId }).populate('products.productId');

        res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });

    } catch (error) {
        console.error("Error fetching order history:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

module.exports = { placeOrder, getOrderHistory };





// const Order = require('../../models/order.model');


//  const Order = require('../../models/product/order.model');
// /**
//  * POST /api/v1/orders
//  * Place a new order (customer)
//  */
// const placeOrder = async (req, res) => {
//   try {
//     const { userId, products, items, totalAmount, shippingAddress } = req.body;

//     // Accept both `products` or `items` for flexibility
//     const normalizedProducts = Array.isArray(products) ? products : Array.isArray(items) ? items : null;

//     if (!userId || !normalizedProducts || !normalizedProducts.length || !totalAmount || !shippingAddress) {
//       return res.status(400).json({ success: false, message: "All fields are required" });
//     }

//     const newOrder = await Order.create({
//       userId,
//       products: normalizedProducts,
//       totalAmount,
//       shippingAddress
//     });

//     res.status(201).json({
//       success: true,
//       message: "Order placed successfully",
//       order: newOrder
//     });
//   } catch (error) {
//     console.error("Error placing order:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// /**
//  * GET /api/v1/orders/:id
//  * Get order details by ID (customer)
//  */
// const getOrderById = async (req, res) => {
//   try {
//     const order = await Order.findById(req.params.id)
//       .populate('products.productId', 'name price');

//     if (!order) {
//       return res.status(404).json({ success: false, message: "Order not found" });
//     }

//     res.status(200).json({ success: true, order });
//   } catch (error) {
//     console.error("Error fetching order:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// /**
//  * GET /api/v1/orders/user/:userId
//  * Get all orders for a user (customer)
//  */
// const getUserOrders = async (req, res) => {
//   try {
//     const orders = await Order.find({ userId: req.params.userId })
//       .sort({ createdAt: -1 });

//     res.status(200).json({
//       success: true,
//       count: orders.length,
//       orders
//     });
//   } catch (error) {
//     console.error("Error fetching user orders:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// /**
//  * GET /api/v1/orders
//  * Get all orders (admin)
//  */
// const getAllOrders = async (_req, res) => {
//   try {
//     const orders = await Order.find()
//       .sort({ createdAt: -1 })
//       .populate('userId', 'name email');

//     res.status(200).json({
//       success: true,
//       count: orders.length,
//       orders
//     });
//   } catch (error) {
//     console.error("Error fetching all orders:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// /**
//  * GET /api/v1/orders/status/:status
//  * Get orders by status (admin)
//  */
// const getOrdersByStatus = async (req, res) => {
//   try {
//     const { status } = req.params;
//     const allowed = ["pending", "processing", "shipped", "delivered", "cancelled"];
//     if (!allowed.includes(status)) {
//       return res.status(400).json({ success: false, message: "Invalid status" });
//     }

//     const orders = await Order.find({ status }).sort({ createdAt: -1 });
//     res.status(200).json({
//       success: true,
//       count: orders.length,
//       orders
//     });
//   } catch (error) {
//     console.error("Error fetching orders by status:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// /**
//  * PUT /api/v1/orders/:id/status
//  * Update order status (admin/staff)
//  */
// const updateOrderStatus = async (req, res) => {
//   try {
//     const { status } = req.body;
//     const allowed = ["pending", "processing", "shipped", "delivered", "cancelled"];
//     if (!allowed.includes(status)) {
//       return res.status(400).json({ success: false, message: "Invalid status" });
//     }

//     const order = await Order.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     );

//     if (!order) {
//       return res.status(404).json({ success: false, message: "Order not found" });
//     }

//     res.status(200).json({ success: true, message: "Order status updated", order });
//   } catch (error) {
//     console.error("Error updating order status:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// /**
//  * DELETE /api/v1/orders/:id
//  * Cancel an order (customer)
//  * Allowed only if status is NOT shipped/delivered
//  */
// const cancelOrder = async (req, res) => {
//   try {
//     const order = await Order.findById(req.params.id);

//     if (!order) return res.status(404).json({ success: false, message: "Order not found" });

//     if (["shipped", "delivered"].includes(order.status)) {
//       return res.status(400).json({ success: false, message: "Order cannot be cancelled at this stage" });
//     }

//     order.status = "cancelled";
//     await order.save();

//     res.status(200).json({
//       success: true,
//       message: "Order cancelled successfully",
//       order
//     });
//   } catch (error) {
//     console.error("Error cancelling order:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// module.exports = {
//   placeOrder,
//   getOrderById,
//   getUserOrders,
//   getAllOrders,
//   getOrdersByStatus,
//   updateOrderStatus,
//   cancelOrder
// };
