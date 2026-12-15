const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET || 'meri-bulbul-change-this-secret-in-production';
const EXPIRES = '7d';

function sign(admin) {
  return jwt.sign({ sub: admin.id, email: admin.email }, SECRET, {
    expiresIn: EXPIRES,
  });
}

function readToken(req) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return null;
  return header.slice(7).trim();
}

function requireAuth(req, res, next) {
  const token = readToken(req);
  if (!token) {
    return res.status(401).json({ message: 'Please sign in to continue.' });
  }
  try {
    req.admin = jwt.verify(token, SECRET);
    return next();
  } catch {
    return res.status(401).json({ message: 'Your session has expired. Please sign in again.' });
  }
}

function optionalAuth(req, _res, next) {
  const token = readToken(req);
  if (token) {
    try {
      req.admin = jwt.verify(token, SECRET);
    } catch {
      req.admin = null;
    }
  }
  next();
}

module.exports = { sign, requireAuth, optionalAuth };
