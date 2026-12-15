const express = require('express');
const db = require('../db');
const { requireAuth } = require('../middleware');

const router = express.Router();

router.get('/', (_req, res) => {
  const data = db.read();
  res.json({ settings: data?.settings || {} });
});

router.put('/', requireAuth, (req, res) => {
  const data = db.read();
  const body = req.body || {};
  const allowed = [
    'storeName',
    'tagline',
    'whatsapp',
    'phone',
    'email',
    'address',
    'hours',
    'instagram',
    'facebook',
    'mapUrl',
    'announcement',
    'established',
  ];

  const next = { ...data.settings };
  for (const key of allowed) {
    if (body[key] !== undefined) next[key] = String(body[key]).trim();
  }
  data.settings = next;
  db.write(data);
  return res.json({ settings: next, message: 'Store details saved.' });
});

module.exports = router;
