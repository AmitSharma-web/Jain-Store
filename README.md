# Meri Bulbul — The Fabric House

A complete luxury storefront and private admin panel for **Meri Bulbul**, a Lahore fabric
and clothing house. The site sells men's fabric, women's ethnic, casual and formal wear, and
a made-to-order bridal collection — with WhatsApp and phone enquiries instead of a cart.

Built as a single repository with a React storefront and an Express API backed by a JSON
file database, so it runs anywhere Node.js runs with no external services.

---

## Quick start

```bash
# 1. Install everything (root, server and client)
npm run setup

# 2. Seed the database (16 products, 8 reviews, store settings, admin account)
npm run seed

# 3a. Development — Vite on :5173, API on :5000
npm run dev

# 3b. Production — build the storefront, then serve everything from Express
npm run build
npm start
```

| Environment | Store | Admin |
| --- | --- | --- |
| Production (`npm start`) | http://localhost:5000 | http://localhost:5000/admin |
| Development (`npm run dev`) | http://localhost:5173 | http://localhost:5173/admin |

### Admin login (seed account)

```
Email:    admin@meribulbul.com
Password: Bulbul@123
```

> Change this password from **Admin → Store settings → Admin password** after your first
> sign-in. Sessions last seven days on the device.

---

## What is included

### Storefront

- **Home** — editorial hero with illustrated fabric panels, collection directory, featured
  "Edit", house story, four promises, client notes and a contact section.
- **Collections** — `/collections` and `/collections/:category` with live search, category
  chips and sorting (newest, price, name). Minimal product cards with fabric, price and a
  direct WhatsApp enquiry link per piece.
- **Product detail** — artwork (or uploaded photo), price, fabric, colours, availability,
  four fabric views, accordions for care, stitching, delivery, and related pieces.
- **Reviews** — published client notes, rating distribution, and a submission form. New
  notes are held for admin approval before appearing.
- **Contact** — sticky WhatsApp and call buttons, tap-to-call, WhatsApp deep links with a
  prefilled message, address, hours and map link.
- **Dark & light mode** — a single toggle, remembered in `localStorage`, with no flash on
  load. Both themes are fully designed.
- **Smooth scrolling** — Lenis with anchor offsets and reduced-motion support.
- **Fully responsive** — designed for phones, tablets and wide desktops.

### Admin panel

- **Login** — JWT authentication, bcrypt password hashing, protected routes.
- **Dashboard** — counts for products, pending reviews, average rating and featured pieces;
  category distribution; latest reviews with one-click approval; recent products.
- **Products** — full CRUD in a modal: name, collection, price, compare-at price, unit,
  fabric, colours, description, stock and featured toggles, image upload or URL, and the
  house artwork composer (palette, weave, silhouette) with live preview.
- **Reviews** — filter by all / pending / published, approve or unpublish, delete.
- **Store settings** — store name, tagline, established year, announcement ribbon,
  WhatsApp number, display phone, email, address, hours, map URL, Instagram, Facebook, and
  password change. Changes appear across the storefront immediately.

---

## Project structure

```
meri bulbul/
├── package.json              # root scripts: setup, dev, build, start, seed
├── server/
│   ├── index.js              # Express entry, static storefront, SPA fallback
│   ├── db.js                 # JSON file database (atomic writes)
│   ├── seed.js               # seed data + admin account
│   ├── middleware.js         # JWT signing and route guards
│   ├── routes/               # auth, products, reviews, settings, upload, stats
│   ├── data/db.json          # created by `npm run seed`
│   └── uploads/              # uploaded product photographs
└── client/
    ├── index.html            # fonts, favicon, theme pre-paint
    ├── vite.config.js        # dev proxy for /api and /uploads
    └── src/
        ├── App.jsx           # public and admin routes
        ├── main.jsx          # providers + stylesheet imports
        ├── components/       # header, footer, artwork, cards, modals…
        ├── context/          # theme, auth, settings, toasts
        ├── hooks/            # Lenis smooth scroll
        ├── lib/              # API client, constants, palettes, formatting
        ├── pages/            # Home, Shop, ProductDetail, Reviews, admin/*
        └── styles/
            ├── theme.css     # ← all design tokens and colours
            ├── base.css
            ├── layout.css
            ├── home.css
            ├── shop.css
            └── admin.css
```

---

## Customising the design

### Colours

Every colour is a CSS custom property in **`client/src/styles/theme.css`**.

- Light mode lives in `:root`.
- Dark mode overrides in `[data-theme="dark"]`.

The most useful tokens:

| Token | Used for |
| --- | --- |
| `--c-bg`, `--c-bg-soft` | Page and alternating section backgrounds |
| `--c-surface`, `--c-surface-2` | Cards, panels, inputs |
| `--c-ink`, `--c-ink-soft`, `--c-muted` | Text hierarchy |
| `--c-gold`, `--c-gold-deep`, `--c-gold-on-dark` | Primary accent and links |
| `--c-emerald`, `--c-wine` | Deep green and wine accents |
| `--c-dark`, `--c-hero` | Hero, contact, footer and page heads |
| `--font-display`, `--font-body` | Cormorant Garamond and Jost |

Change a value, rebuild (`npm run build`) or let Vite hot-reload in development, and the
entire store follows. No component edits needed.

Typography is loaded from Google Fonts in `client/index.html`; swap the two font families
there and in `theme.css` if you prefer different type.

### Product imagery

AI image generation was unavailable in this environment, so the store ships with a custom
**illustrated textile system** (`client/src/components/TextileArt.jsx`): eight fabric
palettes, six weaves (plain, fine weave, zari, floral, stripe, velvet) and six silhouettes
(bolt, kurta, lehenga, shawl, dupatta, suit). These render as crisp SVG artwork at any size.

To use real photography instead:

1. Open **Admin → Products** and edit a piece.
2. Upload a photograph (JPG/PNG/WebP, up to 6 MB) or paste an image URL.
3. Save. The storefront automatically prefers the photo and falls back to the artwork if
   the image cannot load.

The artwork palette/weave/silhouette selectors remain available for every product.

### Contact details, hours and announcement

All customer-facing details are editable in **Admin → Store settings** — no code changes
needed. The seed values are placeholders:

```
WhatsApp:  923001234567
Phone:     +92 300 1234567
Email:     hello@meribulbul.com
Address:   12-C, M.M. Alam Road, Gulberg III, Lahore
Hours:     Mon – Sat · 11:00 am – 9:00 pm
```

Replace them with the real numbers before sharing the site. The WhatsApp field must be in
international format with digits only (no `+`, spaces or dashes) for `wa.me` links to work.

### Announcement ribbon

Set or clear **Store settings → Announcement ribbon**. An empty value hides the ribbon.

---

## Scripts

From the project root:

| Command | What it does |
| --- | --- |
| `npm run setup` | Installs root, server and client dependencies |
| `npm run dev` | Runs API (:5000) and Vite (:5173) together |
| `npm run build` | Builds the storefront into `client/dist` |
| `npm start` | Serves the built storefront and API on :5000 |
| `npm run seed` | Rewrites `server/data/db.json` with fresh seed data |

> `npm run seed` **overwrites** products, reviews, settings and the admin account. Use it
> to reset a demo; do not run it on a live store with real content.

### Environment variables

Optional, all have sensible defaults:

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `5000` | Express port |
| `JWT_SECRET` | development fallback | **Set a long random value in production** |
| `VITE_API_URL` | `/api` | API base URL for the client build |

Create `server/.env` for server variables:

```env
PORT=5000
JWT_SECRET=replace-with-a-long-random-string
```

---

## API overview

| Method | Route | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/auth/login` | public | Sign in, returns JWT |
| `GET` | `/api/auth/me` | admin | Current admin |
| `PUT` | `/api/auth/password` | admin | Change password |
| `GET` | `/api/products` | public | List/filter (`category`, `featured`, `q`, `sort`, `limit`) |
| `GET` | `/api/products/:id` | public | Single product |
| `POST` | `/api/products` | admin | Create |
| `PUT` | `/api/products/:id` | admin | Update |
| `DELETE` | `/api/products/:id` | admin | Delete |
| `GET` | `/api/reviews` | public | Approved reviews; `?all=1` with auth for all |
| `POST` | `/api/reviews` | public | Submit a review (held for approval) |
| `PATCH` | `/api/reviews/:id` | admin | Approve / unpublish |
| `DELETE` | `/api/reviews/:id` | admin | Delete |
| `GET` | `/api/settings` | public | Store settings |
| `PUT` | `/api/settings` | admin | Update store settings |
| `POST` | `/api/upload` | admin | Multipart image upload (`image` field) |
| `GET` | `/api/stats` | admin | Dashboard statistics |

Authenticated requests use `Authorization: Bearer <token>`.

---

## Deploying

1. Set a strong `JWT_SECRET` in the server environment.
2. Run `npm run setup`, `npm run seed` (first time only), then `npm run build`.
3. Start with `npm start` behind a reverse proxy (Nginx, Caddy, etc.).
4. Back up `server/data/db.json` and `server/uploads/` regularly. Both contain the live
   content of the store.
5. For a different port, set `PORT`.

Because the database is a JSON file, run a **single** server instance. If you later need
multiple instances or high write volume, the route layer is small enough to swap onto
SQLite/Postgres without touching the storefront.

---

## Notes & limitations

- **No online checkout.** By design, customers enquire on WhatsApp or by phone. Product
  messages are prefilled with the piece name and price.
- **Reviews are moderated.** New notes never appear until an admin approves them.
- **The seed account is public knowledge** — change the password before going live.
- **Placeholder contact details** are used until you update Store settings.
- **Illustrated artwork replaces photography** until real images are uploaded per product.

---

© Meri Bulbul · The Fabric House · Lahore
