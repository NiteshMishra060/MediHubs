const express = require("express");
const router = express.Router();
const userCtrl = require("../controllers/users/user.controller");
//creating users contacting us collection
router.post('/users/register', userCtrl.registerUser);
router.post('/users/login', userCtrl.loginUser);
router.get('/users/profile', userCtrl.getUserProfile);

router.post("/users/contact-us", userCtrl.CreateUsersContactingUsCollection);



module.exports = router;
