// controllers/admin.controller.js
const bcrypt = require('bcryptjs');
const { generateToken } = require('../../utils/admin.jwt');
const contactusModel = require('../../models/user/contactus.model');
const Product =require("../../models/product/products.model")
require("dotenv").config()
const logger = require("../../utils/logger")
const adminLogin = async (req, res) => {
  try {
    logger.info("admin login start")
    const { email, password } = req.body;
    const adminEmail = process.env.ADMIN_EMAIL
    logger.info("admin email  :- ", adminEmail)
    //   const admin = await Admin.findOne({ email });
    if (!(adminEmail === email)) return res.status(400).json({ message: 'Invalid credentials' });
    //   const isMatch = await bcrypt.compare(password, process.env.ADMIN_PASSWOD);
    if (!(password === process.env.ADMIN_PASSWORD)) return res.status(400).json({ message: 'Invalid credentials' });
    logger.error("generating jwt token ")
    const token = generateToken(email);
    res.json({ token });
  } catch (err) {
    logger.error("error occured during login ", err)
    res.send(err.message)
    console.error(err)
  }
};

const getAllUsersContactingUs = async (req, res) => {
  try {
    logger.info("started getting all those users who wanted to reach out us")
    const users = await contactusModel.find();
    logger.info("getting all those users who wanted to reach out us")
    res.json(users);
  } catch (error) {
    logger.error("errors occured during getting users", error)
    res.send(error)
  }
};

const findOneContactingUsUser = async (req, res) => {
  try {
    logger.info("getting those users who wanted to reach out us by their data")
    const user = await contactusModel.find({ email: req.query?.email });
    logger.info("error occured during login ")
    res.json(user);
  } catch (error) {
    logger.error("error occured :", error.message)
    res.json.send({error:err.message})
  }
}
module.exports = { adminLogin, getAllUsersContactingUs, findOneContactingUsUser }