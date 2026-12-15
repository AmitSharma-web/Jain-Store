const express = require('express');
const crypto = require('crypto');
const db = require('../db');
const { requireAuth } = require('../middleware');

const router = express.Router();

const CATEGORIES = [
  'mens-fabric',
  'womens-ethnic',
  'womens-casual',
  'womens-formal',
  'wedding',
];
const PALETTES = [
  'emerald',
  'ivory',
  'wine',
  'rose',
  'midnight',
  'sand',
  'plum',
  'slate',
];
const MOTIFS = ['plain', 'weave', 'zari', 'floral', 'stripe', 'velvet'];
const TYPES = ['bolt', 'kurta', 'lehenga', 'shawl', 'dupatta', 'suit'];

function cleanProduct(body, existing = {}) {
  const name = String(body.name ?? existing.name ?? '').trim();
  if (!name) throw new Error('A product name is required.');

  const price = Number(body.price ?? existing.price ?? 0);
  if (!Number.isFinite(price) || price < 0) {
    throw new Error('Enter a valid price.');
  }

  const category = String(body.category ?? existing.category ?? 'mens-fabric');
  if (!CATEGORIES.includes(category)) throw new Error('Choose a valid collection.');

  const oldPriceRaw = body.oldPrice ?? existing.oldPrice;
  const oldPrice =
    oldPriceRaw === '' || oldPriceRaw === null || oldPriceRaw === undefined
      ? null
      : Number(oldPriceRaw);

  const colors = Array.isArray(body.colors)
    ? body.colors
    : String(body.colors ?? existing.colors?.join(', ') ?? '')
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean);

  return {
    name,
    category,
    fabric: String(body.fabric ?? existing.fabric ?? '').trim(),
    price,
    oldPrice: Number.isFinite(oldPrice) && oldPrice > 0 ? oldPrice : null,
    unit: String(body.unit ?? existing.unit ?? 'per piece').trim(),
    colors,
    description: String(body.description ?? existing.description ?? '').trim(),
    image: String(body.image ?? existing.image ?? '').trim(),
    palette: PALETTES.includes(body.palette) ? body.palette : existing.palette || 'emerald',
    motif: MOTIFS.includes(body.motif) ? body.motif : existing.motif || 'plain',
    type: TYPES.includes(body.type) ? body.type : existing.type || 'bolt',
    featured: Boolean(body.featured ?? existing.featured ?? false),
    inStock: Boolean(body.inStock ?? existing.inStock ?? true),
  };
}

router.get('/', (req, res) => {
  const { category, featured, q, sort = 'newest', limit } = req.query;
  const data = db.read();
  let items = [...(data?.products || [])];

  if (category && category !== 'all') {
    items = items.filter((p) => p.category === category);
  }
  if (featured === 'true' || featured === '1') {
    items = items.filter((p) => p.featured);
  }
  if (q) {
    const term = String(q).toLowerCase();
    items = items.filter((p) =>
      [p.name, p.fabric, p.description, p.category, ...(p.colors || [])]
        .join(' ')
        .toLowerCase()
        .includes(term)
    );
  }

  switch (sort) {
    case 'price-asc':
      items.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      items.sort((a, b) => b.price - a.price);
      break;
    case 'name':
      items.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  if (limit) items = items.slice(0, Number(limit) || items.length);

  res.json({ items, total: items.length });
});

router.get('/:id', (req, res) => {
  const data = db.read();
  const product = (data?.products || []).find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found.' });
  return res.json({ product });
});

router.post('/', requireAuth, (req, res) => {
  let product;
  try {
    product = cleanProduct(req.body || {});
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
  const data = db.read();
  data.products = data.products || [];
  const created = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...product,
  };
  data.products.unshift(created);
  db.write(data);
  return res.status(201).json({ product: created });
});

router.put('/:id', requireAuth, (req, res) => {
  const data = db.read();
  const index = (data.products || []).findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Product not found.' });

  let updates;
  try {
    updates = cleanProduct(req.body || {}, data.products[index]);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
  const updated = { ...data.products[index], ...updates };
  data.products[index] = updated;
  db.write(data);
  return res.json({ product: updated });
});

router.delete('/:id', requireAuth, (req, res) => {
  const data = db.read();
  const before = (data.products || []).length;
  data.products = (data.products || []).filter((p) => p.id !== req.params.id);
  if (data.products.length === before) {
    return res.status(404).json({ message: 'Product not found.' });
  }
  db.write(data);
  return res.json({ message: 'Product deleted.' });
});

module.exports = router;
module.exports.CATEGORIES = CATEGORIES;
