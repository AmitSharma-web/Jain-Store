const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');
const { sign, requireAuth } = require('../middleware');

const router = express.Router();

router.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }
  const data = db.read();
  const admin = data?.admin;
  if (!admin || admin.email.toLowerCase() !== String(email).toLowerCase()) {
    return res.status(401).json({ message: 'Those details do not match our records.' });
  }
  if (!bcrypt.compareSync(String(password), admin.passwordHash)) {
    return res.status(401).json({ message: 'Those details do not match our records.' });
  }
  return res.json({
    token: sign(admin),
    admin: { id: admin.id, email: admin.email },
  });
});

router.get('/me', requireAuth, (req, res) => {
  const data = db.read();
  if (!data?.admin || data.admin.id !== req.admin.sub) {
    return res.status(401).json({ message: 'Account not found.' });
  }
  return res.json({ admin: { id: data.admin.id, email: data.admin.email } });
});

router.put('/password', requireAuth, (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ message: 'Both passwords are required.' });
  }
  if (String(newPassword).length < 8) {
    return res.status(400).json({ message: 'Your new password needs at least 8 characters.' });
  }
  const data = db.read();
  if (!data?.admin || !bcrypt.compareSync(String(currentPassword), data.admin.passwordHash)) {
    return res.status(400).json({ message: 'Your current password is incorrect.' });
  }
  data.admin.passwordHash = bcrypt.hashSync(String(newPassword), 10);
  db.write(data);
  return res.json({ message: 'Password updated.' });
});

module.exports = router;
