// routes/admin.routes.js
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/admin/admin.controller');
const { verifyAdmin } = require('../middlewares/admin.middleware');
// admin login api
router.post('/admin/login', ctrl.adminLogin);
// get users contacting us api
router.get('/admin/get-all-users', verifyAdmin, ctrl.getAllUsersContactingUs);
// find users by their email who were trying to contact us
router.get('/admin/find-users', verifyAdmin, ctrl.findOneContactingUsUser);


module.exports = router;
