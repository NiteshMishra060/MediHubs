// utils/jwt.js
const jwt = require('jsonwebtoken');
const logger=require('../utils/logger')
const generateToken = (adminemail) => {
  logger.info("creating jwt token for user :- ",adminemail)
    return jwt.sign(
    { id: adminemail, role: "admin" },
    process.env.JWT_SECRET_CODE,
    { expiresIn: '1d' }
  );
};

module.exports = { generateToken };
