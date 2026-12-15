require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const db = require('./db');
const { seed } = require('./seed');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: true }));
app.use(express.json({ limit: '6mb' }));
app.use(express.urlencoded({ extended: true, limit: '6mb' }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads'), { maxAge: '7d' }));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/settings', require('./routes/settings'));
app.use('/api/upload', require('./routes/upload'));
app.use('/api/stats', require('./routes/stats'));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, name: 'Meri Bulbul API' });
});

app.use('/api', (_req, res) => {
  res.status(404).json({ message: 'API route not found.' });
});

const dist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(dist, 'index.html'));
  });
} else {
  app.get('/', (_req, res) => {
    res.send(
      '<h1 style="font-family:Georgia,serif;padding:3rem">Meri Bulbul API</h1>' +
        '<p style="font-family:sans-serif;padding:0 3rem">The storefront has not been built yet. ' +
        'Run <code>npm run build</code> and restart, or use <code>npm run dev</code> for development.</p>'
    );
  });
}

app.use((err, _req, res, _next) => {
  console.error('[server]', err);
  const status = err.status || 500;
  res.status(status).json({
    message: status === 500 ? 'Something went wrong on our side.' : err.message,
  });
});

const existed = Boolean(db.read());
if (!existed) {
  seed();
  console.log('[setup] Fresh database created.');
  console.log('[setup] Admin login → admin@meribulbul.com / Bulbul@123');
}

app.listen(PORT, () => {
  console.log('');
  console.log('  MERI BULBUL · The Fabric House');
  console.log(`  API      http://localhost:${PORT}/api`);
  if (fs.existsSync(dist)) console.log(`  Store    http://localhost:${PORT}`);
  console.log(`  Admin    http://localhost:${PORT}/admin`);
  console.log('');
});
