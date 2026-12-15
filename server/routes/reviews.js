const express = require('express');
const crypto = require('crypto');
const db = require('../db');
const { requireAuth, optionalAuth } = require('../middleware');

const router = express.Router();

router.get('/', optionalAuth, (req, res) => {
  const data = db.read();
  let items = [...(data?.reviews || [])];

  const wantsAll = req.query.all === '1' || req.query.all === 'true';
  if (wantsAll) {
    if (!req.admin) {
      return res.status(401).json({ message: 'Please sign in to continue.' });
    }
  } else {
    items = items.filter((r) => r.approved);
  }

  if (req.query.status === 'pending') {
    items = items.filter((r) => !r.approved);
  } else if (req.query.status === 'approved') {
    items = items.filter((r) => r.approved);
  }

  items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const limit = Number(req.query.limit);
  if (limit > 0) items = items.slice(0, limit);

  const approved = (data?.reviews || []).filter((r) => r.approved);
  const average =
    approved.length > 0
      ? approved.reduce((sum, r) => sum + Number(r.rating || 0), 0) / approved.length
      : 0;

  return res.json({
    items,
    total: items.length,
    approvedCount: approved.length,
    averageRating: Number(average.toFixed(1)),
  });
});

router.post('/', (req, res) => {
  const { name, rating, text, product } = req.body || {};
  const cleanName = String(name || '').trim();
  const cleanText = String(text || '').trim();
  const stars = Number(rating);

  if (cleanName.length < 2) {
    return res.status(400).json({ message: 'Please share your name.' });
  }
  if (cleanText.length < 10) {
    return res.status(400).json({ message: 'Tell us a little more — at least 10 characters.' });
  }
  if (!Number.isFinite(stars) || stars < 1 || stars > 5) {
    return res.status(400).json({ message: 'Please choose a rating from 1 to 5.' });
  }

  const data = db.read();
  data.reviews = data.reviews || [];
  const review = {
    id: crypto.randomUUID(),
    name: cleanName.slice(0, 80),
    rating: Math.round(stars),
    text: cleanText.slice(0, 1200),
    product: String(product || '').trim().slice(0, 120),
    approved: false,
    createdAt: new Date().toISOString(),
  };
  data.reviews.unshift(review);
  db.write(data);

  return res.status(201).json({
    review,
    message: 'Thank you — your review is with us for a quick check.',
  });
});

router.patch('/:id', requireAuth, (req, res) => {
  const data = db.read();
  const review = (data.reviews || []).find((r) => r.id === req.params.id);
  if (!review) return res.status(404).json({ message: 'Review not found.' });

  if (typeof req.body.approved === 'boolean') review.approved = req.body.approved;
  if (req.body.rating) {
    const stars = Number(req.body.rating);
    if (stars >= 1 && stars <= 5) review.rating = Math.round(stars);
  }
  db.write(data);
  return res.json({ review });
});

router.delete('/:id', requireAuth, (req, res) => {
  const data = db.read();
  const before = (data.reviews || []).length;
  data.reviews = (data.reviews || []).filter((r) => r.id !== req.params.id);
  if (data.reviews.length === before) {
    return res.status(404).json({ message: 'Review not found.' });
  }
  db.write(data);
  return res.json({ message: 'Review deleted.' });
});

module.exports = router;
