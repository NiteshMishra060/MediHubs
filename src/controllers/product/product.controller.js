// services/productService.js
const Product = require('../../models/product/products.model');


// Add Product
const addProducts = async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.status(201).json({ success: true, product });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
}



const getProducts = async (search, category) => {
    const query = {};

    // Ensure search is a string
    if (typeof search === 'string' && search.trim() !== '') {
        const keywords = search.trim().split(/\s+/); // split by spaces
        query.$or = [
            { name: { $regex: keywords.join('|'), $options: 'i' } },
            { description: { $regex: keywords.join('|'), $options: 'i' } },
            { brand: { $regex: keywords.join('|'), $options: 'i' } },
            { tags: { $in: keywords.map(k => new RegExp(k, 'i')) } }
        ];
    }

    if (typeof category === 'string' && category.trim() !== '') {
        query.category = category.trim();
    }

    try {
        const products = await Product.find(query).sort({ createdAt: -1 });
        return products;
    } catch (err) {
        console.error('Error in getProducts service:', err);
        throw new Error('Failed to fetch products');
    }
};

/**
 * Fetch products with search & category filter
 */
const getProductsAfterFilter = async (req, res) => {
    try {
        const { search = "", category = "" } = req.query;
        const products = await getProducts(search, category);

        return res.status(200).json({
            success: true,
            count: products.length,
            products
        });
    } catch (error) {
        console.error('Error fetching filtered products:', error.message);
        return res.status(500).json({ success: false, message: 'Server Error' });
    }
};

/**
 * GET /api/v1/get-products
 * Fetch all products without filters
 */
const getAllProducts = async (req, res) => {
    try {
        console.log("Getting all products...");
        const products = await Product.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: products.length,
            products
        });
    } catch (error) {
        console.error('Error fetching all products:', error.message);
        return res.status(500).json({ success: false, message: 'Server Error' });
    }
};

const getProductDetails = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            product
        });
    } catch (error) {
        console.error('Error fetching product details:', error.message);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};



const updateProductDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        // Find product and update
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Product updated successfully',
            product: updatedProduct
        });
    } catch (error) {
        console.error('Error updating product:', error.message);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};


const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Product deleted successfully',
            deletedProduct
        });
    } catch (error) {
        console.error('Error deleting product:', error.message);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

module.exports = {
    addProducts,
    getProducts,
    getProductsAfterFilter,
    getAllProducts,
    getProductDetails,
    updateProductDetails,
    deleteProduct
};
