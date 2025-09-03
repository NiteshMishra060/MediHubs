const ContactUs = require("../../models/user/contactus.model");
const logger = require("../../utils/logger")
const User = require("../../models/user/register.model")
const bcrypt = require('bcryptjs');

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Email already registered'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });
    } catch (error) {
        console.error('Error registering user:', error.message);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};



// POST /api/users/login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if all fields are provided
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // // Generate JWT token
        // const token = jwt.sign(
        //     { id: user._id, email: user.email },
        //     process.env.JWT_SECRET || "yoursecretkey",
        //     { expiresIn: "1h" }
        // );

        res.status(200).json({
            success: true,
            message: "Login successful",
            // token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Error logging in user:", error.message);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};



// GET /api/users/profile
const getUserProfile = async (req, res) => {
    try {
        const userId = req.user?.id || req.query.userId; // from auth middleware or query param

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User ID is required"
            });
        }

        const user = await User.findById(userId).select('-password');
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        console.error("Error fetching user profile:", error.message);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};




//storing data of contacting user
const CreateUsersContactingUsCollection = async (req, res) => {
    try {
        logger.info("start creating users contacting us collection")
        const { name, email, mobile, message } = req.body;
        console.log("name, email, mobile, message :-  ", name, email, mobile, message)
        if (!name || !email || !mobile || !message) {
            return res.status(400).json({ msg: "All fields are required." });
        }
        logger.info("creating users contacting us collection")
        const contactUs = new ContactUs({ name, email, mobile, message });
        await contactUs.save();

        res.status(201).json({
            msg: "Contact form submitted successfully.",
            contact: contactUs
        });
    } catch (err) {
        logger.error("error occured during creating contactus user", err)
        res.status(500).json({ msg: "Server error", error: err.message });
    }
};

module.exports = { CreateUsersContactingUsCollection, registerUser, loginUser, getUserProfile };