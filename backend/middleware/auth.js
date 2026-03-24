const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // Get token from header
  const token = req.header('Authorization');

  // Check if no token
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  // Verify token
  try {
    const splitToken = token.split(' ')[1]; // "Bearer <token>"
    if (!splitToken) {
        return res.status(401).json({ message: 'Token format is Invalid' });
    }
    const decoded = jwt.verify(splitToken, process.env.JWT_SECRET || 'secret_key');
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};
