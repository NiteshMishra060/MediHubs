const Cart = require('../../models/product/cart.model');
const Product = require('../../models/product/products.model');

// POST /api/cart
const addToCart = async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body;

        if (!userId || !productId) {
            return res.status(400).json({
                success: false,
                message: "User ID and Product ID are required"
            });
        }

        // Check if product exists
        const productExists = await Product.findById(productId);
        if (!productExists) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        // Check if product already in cart
        let cartItem = await Cart.findOne({ userId, productId });
        if (cartItem) {
            cartItem.quantity += quantity || 1;
            await cartItem.save();
        } else {
            cartItem = new Cart({
                userId,
                productId,
                quantity: quantity || 1
            });
            await cartItem.save();
        }

        res.status(201).json({
            success: true,
            message: "Product added to cart",
            cartItem
        });

    } catch (error) {
        console.error("Error adding to cart:", error.message);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// GET /api/cart
const getCartItems = async (req, res) => {
    try {
        const { userId } = req.query;

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User ID is required"
            });
        }

        const cartItems = await Cart.find({ userId })
            .populate('productId', 'name price description');

        if (!cartItems.length) {
            return res.status(404).json({
                success: false,
                message: "No items found in cart"
            });
        }

        res.status(200).json({
            success: true,
            message: "Cart items fetched successfully",
            cartItems
        });

    } catch (error) {
        console.error("Error fetching cart items:", error.message);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};



// DELETE /api/cart/:id
const removeFromCart = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedItem = await Cart.findByIdAndDelete(id);

        if (!deletedItem) {
            return res.status(404).json({
                success: false,
                message: "Cart item not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Item removed from cart successfully"
        });

    } catch (error) {
        console.error("Error removing cart item:", error.message);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

module.exports = { addToCart, getCartItems, removeFromCart };
