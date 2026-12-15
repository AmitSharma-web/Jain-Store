const express = require('express');
const db = require('../db');
const { requireAuth } = require('../middleware');

const router = express.Router();

router.get('/', requireAuth, (_req, res) => {
  const data = db.read();
  const products = data?.products || [];
  const reviews = data?.reviews || [];
  const approved = reviews.filter((r) => r.approved);

  const categoryCounts = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  const average =
    approved.length > 0
      ? approved.reduce((sum, r) => sum + Number(r.rating || 0), 0) / approved.length
      : 0;

  res.json({
    stats: {
      products: products.length,
      featured: products.filter((p) => p.featured).length,
      inStock: products.filter((p) => p.inStock).length,
      reviews: reviews.length,
      approvedReviews: approved.length,
      pendingReviews: reviews.filter((r) => !r.approved).length,
      averageRating: Number(average.toFixed(1)),
      categoryCounts,
    },
    recentReviews: [...reviews]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5),
    recentProducts: [...products]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 4),
  });
});

module.exports = router;
