// middlewares/auth.middleware.js
const jwt = require('jsonwebtoken');
const logger = require('../utils/logger')
const verifyAdmin = (req, res, next) => {
  logger.info("started verifying admin middleware")
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Access Denied' });

  try {
    logger.info("verifying admin middleware")
    const decoded = jwt.verify(token, process.env.JWT_SECRET_CODE);
    if (decoded.role !== 'admin') {
      logger.info("admin role not matched")
      return res.status(403).json({ message: 'Admins only' });
    }
    req.admin = decoded;
    next();
  } catch (err) {
    logger.error("error occured during jwt token verification", err)
    res.status(401).json({ message: 'Invalid token' });
  }
};

module.exports = { verifyAdmin };