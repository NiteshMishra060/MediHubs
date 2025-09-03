const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/product/product.controller');
const { verifyAdmin } = require('../middlewares/admin.middleware');

//add products
router.post('/products/add-products', verifyAdmin, ctrl.addProducts);
router.get('/products/get-filtered-products', ctrl.getProducts);
router.get('/products/get-all-products', ctrl.getAllProducts);
router.get('/products/:id',ctrl.getProductDetails);
router.put('/products/:id',verifyAdmin, ctrl.updateProductDetails);
router.delete('/products/:id',verifyAdmin, ctrl.deleteProduct);

module.exports = router;
