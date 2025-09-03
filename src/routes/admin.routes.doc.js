// routes/admin.routes.js
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/admin/admin.controller');
const { verifyAdmin } = require('../middlewares/admin.middleware');

/**
 * @swagger
 * /admin/login:
 *   post:
 *     summary: Admin login
 *     tags: [Admin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email: { type: string }
 *               password: { type: string }
 *     responses:
 *       200:
 *         description: JWT token
 */
router.post('/admin/login', ctrl.adminLogin);

/**
 * @swagger
 * /admin/get-all-users:
 *   get:
 *     summary: Get all users who tried to contact
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of contacting users
 */
router.get('/admin/get-all-users', verifyAdmin, ctrl.getAllUsersContactingUs);

/**
 * @swagger
 * /admin/find-users:
 *   get:
 *     summary: Find user by email who contacted
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: email
 *         schema:
 *           type: string
 *         required: true
 *         description: Email of the user
 *     responses:
 *       200:
 *         description: Contacting user info
 */
router.get('/admin/find-users', verifyAdmin, ctrl.findOneContactingUsUser);


module.exports = router;
