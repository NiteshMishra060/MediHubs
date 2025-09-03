const express = require("express");
const router = express.Router();
const userCtrl = require("../controllers/users/user.controller");

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management APIs
 */




/**
 * @swagger
 * /users/register:
 *   post:
 *     summary: Register a new user
 *     description: Create a new user account with name, email, and password.
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 example: johndoe@example.com
 *               password:
 *                 type: string
 *                 example: StrongPass123
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Email already registered
 *       500:
 *         description: Server error
 */
router.post('/users/register', userCtrl.registerUser);



/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Login a user
 *     tags: [Users]
 *     description: Authenticate user with email and password, returns a JWT token on success.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: johndoe@example.com
 *               password:
 *                 type: string
 *                 example: StrongPass123
 *     responses:
 *       200:
 *         description: Login successful, returns JWT token and user data
 *       400:
 *         description: Invalid credentials or missing fields
 *       500:
 *         description: Server error
 */
router.post('/users/login', userCtrl.loginUser);



/**
 * @swagger
 * /users/profile:
 *   get:
 *     summary: Get user profile
 *     tags: [Users]
 *     description: Retrieve the profile of a logged-in user by providing user ID (through authentication or query parameter).
 *     parameters:
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
 *         required: false
 *         description: User ID to fetch profile (optional if using authentication middleware).
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *       400:
 *         description: Missing user ID
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.get('/users/profile', userCtrl.getUserProfile);


/**
 * @swagger
 * /users/contact-us:
 *   post:
 *     summary: Submit contact form data from user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - mobile
 *               - message
 *             properties:
 *               name:
 *                 type: string
 *                 example: Nitesh Mishra
 *               email:
 *                 type: string
 *                 format: email
 *                 example: nitesh@example.com
 *               mobile:
 *                 type: string
 *                 example: "9876543210"
 *               message:
 *                 type: string
 *                 example: I'm interested in your service.
 *     responses:
 *       201:
 *         description: Contact form submitted successfully
 *       400:
 *         description: Missing required fields
 *       500:
 *         description: Internal server error
 */

router.post("/users/contact-us", userCtrl.CreateUsersContactingUsCollection);


module.exports = router;
