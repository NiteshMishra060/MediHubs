const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/product/product.controller');
const { verifyAdmin } = require('../middlewares/admin.middleware');



/**
 * @swagger
 * /products/add-products:
 *   post:
 *     summary: Add a new product
 *     description: Creates a new product in the database. Only accessible by admins.
 *     tags:
 *       - Products
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - category
 *               - description
 *               - price
 *               - stock
 *             properties:
 *               name:
 *                 type: string
 *                 example: Whey Protein Isolate
 *               category:
 *                 type: string
 *                 enum: [Protein, Supplement, Medicine, Vitamin, Others]
 *                 example: Protein
 *               subCategory:
 *                 type: string
 *                 example: Whey
 *               description:
 *                 type: string
 *                 example: High-quality whey protein isolate for muscle recovery.
 *               price:
 *                 type: number
 *                 example: 49.99
 *               discount:
 *                 type: number
 *                 default: 0
 *                 example: 10
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   example: https://example.com/product-image.jpg
 *               stock:
 *                 type: number
 *                 example: 100
 *               brand:
 *                 type: string
 *                 example: Optimum Nutrition
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *                   example: protein, whey, supplement
 *     responses:
 *       201:
 *         description: Product created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Product created successfully
 *                 product:
 *                   $ref: '#/components/schemas/Product'
 *       400:
 *         description: Invalid input data
 *       401:
 *         description: Unauthorized - Admin access required
 *       500:
 *         description: Internal server error
 */

//add products
router.post('/products/add-products', verifyAdmin, ctrl.addProducts);

/**
 * @swagger
 *  /products/get-filtered-products:
 *   get:
 *     summary: Get products with optional search and category filter
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Comma-separated keywords to search
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Category name
 *     responses:
 *       200:
 *         description: List of products
 */
router.get('/products/get-products', ctrl.getProductsAfterFilter);

/**
 * @swagger
 * /products/get-all-products:
 *   get:
 *     summary: Get all products
 *     description: Fetches all products from the database without filters.
 *     tags:
 *       - Products
 *     responses:
 *       200:
 *         description: List of all products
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
 *                 products:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Product'
 *       500:
 *         description: Internal server error
 */
router.get('/products/get-all-products', ctrl.getAllProducts);


/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Get product details by ID
 *     description: Fetch a single product's details using its MongoDB ObjectId.
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The product's MongoDB ObjectId
 *     responses:
 *       200:
 *         description: Product details fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 product:
 *                   type: object
 *                   example:
 *                     _id: "66bc95b5b12a1d57b79c1b1c"
 *                     name: "Whey Protein"
 *                     brand: "MuscleTech"
 *                     category: "Protein"
 *                     price: 1999
 *                     description: "High quality whey protein"
 *                     createdAt: "2025-08-15T09:00:00.000Z"
 *                     updatedAt: "2025-08-15T09:00:00.000Z"
 *       404:
 *         description: Product not found
 *       500:
 *         description: Server error
 */
router.get('/products/:id', ctrl.getProductDetails);


/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Update product details
 *     description: Update an existing product's details by its MongoDB ObjectId.
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The product's MongoDB ObjectId
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Whey Protein
 *               brand:
 *                 type: string
 *                 example: MuscleTech
 *               category:
 *                 type: string
 *                 example: Protein
 *               price:
 *                 type: number
 *                 example: 1999
 *               description:
 *                 type: string
 *                 example: High quality whey protein supplement
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["whey", "protein", "supplement"]
 *     responses:
 *       200:
 *         description: Product updated successfully
 *       404:
 *         description: Product not found
 *       500:
 *         description: Server error
 */
router.put('/products/:id',verifyAdmin, ctrl.updateProductDetails);



/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Delete a product
 *     description: Permanently delete a product by its MongoDB ObjectId.
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The product's MongoDB ObjectId
 *     responses:
 *       200:
 *         description: Product deleted successfully
 *       404:
 *         description: Product not found
 *       500:
 *         description: Server error
 */
router.delete('/products/:id',verifyAdmin, ctrl.deleteProduct);
module.exports = router;
