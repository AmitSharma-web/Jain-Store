const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const db = require("./db");

const uid = () => crypto.randomUUID();
const now = new Date().toISOString();

const products = [
  {
    name: "Sultanat Karandi",
    category: "mens-fabric",
    fabric: "Long-staple cotton karandi",
    price: 3850,
    oldPrice: 4400,
    unit: "per meter",
    colors: ["Charcoal", "Camel", "Ivory"],
    image: "/images/products/sultanat-karandi.jpg",
    description:
      "A winter-weight karandi woven from long-staple cotton with a dry, refined hand. It tailors beautifully into classic shalwar kameez and holds a crisp press all day. Available by the meter in three grounded shades.",
    palette: "slate",
    motif: "weave",
    type: "bolt",
    featured: true,
    inStock: true,
  },
  {
    name: "Lalazar Wool Suiting",
    category: "mens-fabric",
    fabric: "Wool blend twill",
    price: 5200,
    unit: "per meter",
    colors: ["Camel", "Graphite", "Navy"],
    image: "/images/products/lalazar-wool.jpg",
    description:
      "A soft wool blend with a subtle diagonal twill and an easy drape. Cut it for formal suits, waistcoats and winter bandhgalas. A 60/40 wool blend for everyday resilience.",
    palette: "sand",
    motif: "stripe",
    type: "bolt",
    featured: false,
    inStock: true,
  },
  {
    name: "Kohsar Boski",
    category: "mens-fabric",
    fabric: "Pure boski silk",
    price: 4600,
    unit: "per meter",
    colors: ["Ivory", "Sand", "Stone"],
    image: "/images/products/kohsar-boski.jpg",
    description:
      "The quiet luxury of pure boski — fluid, breathable and lightly lustrous. Perfect for summer kurtas and unstitched suits. Wash cold and line dry in shade to keep its finish.",
    palette: "ivory",
    motif: "plain",
    type: "bolt",
    featured: true,
    inStock: true,
  },
  {
    name: "Zulfiqar Wash & Wear",
    category: "mens-fabric",
    fabric: "Poly-cotton wash & wear",
    price: 2950,
    oldPrice: 3400,
    unit: "per meter",
    colors: ["Slate", "Beige", "Black"],
    image: "/images/products/zulfiqar-wash-wear.jpg",
    description:
      "An everyday wash-and-wear with a smooth finish and dependable colour. Wrinkle-resistant, easy to stitch, and made for the daily rotation.",
    palette: "midnight",
    motif: "weave",
    type: "bolt",
    featured: false,
    inStock: true,
  },
  {
    name: "Noor Chikankari Kurta",
    category: "womens-ethnic",
    fabric: "Hand-embroidered cotton voile",
    price: 8900,
    oldPrice: 10500,
    unit: "per piece",
    colors: ["Ivory", "Powder Blue"],
    image: "/images/products/noor-chikankari.jpg",
    description:
      "Hand-embroidered chikankari on soft cotton voile, finished with a scalloped hem. An heirloom piece for Eid, mehndi mornings and everything in between. Includes matching trouser and chiffon dupatta.",
    palette: "ivory",
    motif: "floral",
    type: "kurta",
    featured: true,
    inStock: true,
  },
  {
    name: "Gulbahar Lawn Set",
    category: "womens-ethnic",
    fabric: "Premium printed lawn",
    price: 6450,
    unit: "3-piece suit",
    colors: ["Rose", "Sage", "Butter"],
    image: "/images/products/gulbahar-lawn.jpg",
    description:
      "A three-piece lawn set with a painterly floral print and a lightweight chiffon dupatta. Crisp, breathable and made for long summer days.",
    palette: "rose",
    motif: "floral",
    type: "kurta",
    featured: false,
    inStock: true,
  },
  {
    name: "Mahtab Organza",
    category: "womens-ethnic",
    fabric: "Embroidered organza",
    price: 7200,
    unit: "per piece",
    colors: ["Dusty Rose", "Lilac"],
    image: "/images/products/bagh-silk-dupatta.jpg",
    description:
      "Dusty-rose organza with fine zari work and a hand-finished neckline. Layer it over a silk slip for evening functions and summer soirées.",
    palette: "plum",
    motif: "zari",
    type: "kurta",
    featured: false,
    inStock: true,
  },
  {
    name: "Anaya Ivory Kurta",
    category: "womens-casual",
    fabric: "Cotton silk",
    price: 4950,
    unit: "per piece",
    colors: ["Ivory", "Oat"],
    image: "/images/products/noor-chikankari.jpg",
    description:
      "Our signature ivory kurta in breathable cotton silk. Clean lines, a mandarin collar and side slits — quietly elegant, endlessly wearable.",
    palette: "ivory",
    motif: "plain",
    type: "kurta",
    featured: true,
    inStock: true,
  },
  {
    name: "Ravi Linen Shirt",
    category: "womens-casual",
    fabric: "European linen",
    price: 5400,
    unit: "per piece",
    colors: ["Sage", "Chalk", "Clay"],
    image: "/images/products/ravi-linen-shirt.jpg",
    description:
      "European linen in a soft sage, cut with a relaxed shoulder and a curved hem. Gets softer with every wash — a quiet everyday favourite.",
    palette: "emerald",
    motif: "weave",
    type: "suit",
    featured: false,
    inStock: true,
  },
  {
    name: "Amber Pleated Co-ord",
    category: "womens-casual",
    fabric: "Pleated georgette",
    price: 8200,
    unit: "2-piece set",
    colors: ["Amber", "Bronze"],
    image: "/images/products/dastan-raw-silk.jpg",
    description:
      "A pleated co-ord in warm amber georgette. Elasticated waist, fluid movement, and a silhouette that works from brunch to dinner.",
    palette: "sand",
    motif: "stripe",
    type: "suit",
    featured: false,
    inStock: true,
  },
  {
    name: "Mehr Chiffon Formal",
    category: "womens-formal",
    fabric: "Hand-worked chiffon",
    price: 12500,
    oldPrice: 14500,
    unit: "per piece",
    colors: ["Emerald", "Midnight"],
    image: "/images/products/mehr-chiffon-formal.jpg",
    description:
      "Deep emerald chiffon with hand-worked zardozi along the bodice and cuffs. A statement for formal evenings; includes a soft inner lining.",
    palette: "emerald",
    motif: "zari",
    type: "lehenga",
    featured: true,
    inStock: true,
  },
  {
    name: "Bagh Silk Dupatta",
    category: "womens-formal",
    fabric: "Pure raw silk",
    price: 7800,
    unit: "per piece",
    colors: ["Wine", "Emerald", "Gold"],
    image: "/images/products/bagh-silk-dupatta.jpg",
    description:
      "Pure raw silk in deep wine, bordered with a fine gold zari. The finishing touch for any formal outfit, from mehndi to walima.",
    palette: "wine",
    motif: "zari",
    type: "dupatta",
    featured: false,
    inStock: true,
  },
  {
    name: "Dastan Raw Silk",
    category: "womens-formal",
    fabric: "Champagne raw silk",
    price: 9600,
    unit: "per meter",
    colors: ["Champagne", "Pearl"],
    image: "/images/products/dastan-raw-silk.jpg",
    description:
      "A champagne raw silk with a beautiful slub texture. Sold by the meter — ideal for tailored suits, sarees and occasion wear.",
    palette: "sand",
    motif: "plain",
    type: "bolt",
    featured: false,
    inStock: true,
  },
  {
    name: "Zohra Velvet Shawl",
    category: "wedding",
    fabric: "Silk velvet with zardozi",
    price: 18900,
    unit: "per piece",
    colors: ["Wine", "Emerald"],
    image: "/images/products/zohra-velvet-shawl.jpg",
    description:
      "A plush wine velvet shawl with a zardozi border and hand-knotted fringe. Wraps you in warmth for winter weddings and evening gatherings.",
    palette: "wine",
    motif: "velvet",
    type: "shawl",
    featured: true,
    inStock: true,
  },
  {
    name: "Shahzadi Bridal Lehenga",
    category: "wedding",
    fabric: "Raw silk with zardozi & dabka",
    price: 145000,
    unit: "made to order",
    colors: ["Crimson", "Deep Maroon"],
    image: "/images/products/shahzadi-bridal-lehenga.jpg",
    description:
      "A crimson bridal lehenga on pure raw silk, hand-embroidered with zardozi, dabka and kora. Made to order with a personalised fitting. Allow 6–8 weeks.",
    palette: "wine",
    motif: "zari",
    type: "lehenga",
    featured: true,
    inStock: true,
  },
  {
    name: "Sahar Cotton Net",
    category: "wedding",
    fabric: "Gold-threaded cotton net",
    price: 14500,
    unit: "per meter",
    colors: ["Antique Gold", "Ivory"],
    image: "/images/products/kohsar-boski.jpg",
    description:
      "Gold-threaded cotton net for bridal and formal layers. Light, structured and beautifully sheer — perfect over a solid silk base.",
    palette: "rose",
    motif: "floral",
    type: "dupatta",
    featured: false,
    inStock: false,
  },
].map((p) => ({
  id: uid(),
  createdAt: now,
  ...p,
}));

const reviews = [
  {
    name: "Ayesha Khan",
    rating: 5,
    text: "The karandi I ordered for my husband was even better in person. Beautiful weight, and the team helped me pick the right shade over WhatsApp.",
    product: "Sultanat Karandi",
    approved: true,
  },
  {
    name: "Hamza Sheikh",
    rating: 5,
    text: "Genuinely premium fabric at a fair price. I have ordered three suits from here now and the stitching quality has been consistent every time.",
    product: "Lalazar Wool Suiting",
    approved: true,
  },
  {
    name: "Mahnoor Ali",
    rating: 4,
    text: "My Eid kurta was lovely — the chikankari is delicate and the finishing is neat. Delivery took a day longer than expected but worth the wait.",
    product: "Noor Chikankari Kurta",
    approved: true,
  },
  {
    name: "Bilal Ahmed",
    rating: 5,
    text: "Went in for one metre of boski and stayed for an hour. The collection is beautifully curated and there is no pushy sales talk.",
    product: "Kohsar Boski",
    approved: true,
  },
  {
    name: "Zainab Raza",
    rating: 5,
    text: "They made my bridal lehenga exactly as I imagined. The zardozi work is exquisite and the fittings were handled so patiently.",
    product: "Shahzadi Bridal Lehenga",
    approved: true,
  },
  {
    name: "Fatima Noor",
    rating: 4,
    text: "The organza is stunning and the colour is true to the photos. I would love to see more shades in the collection.",
    product: "Mahtab Organza",
    approved: true,
  },
  {
    name: "Sana Tariq",
    rating: 5,
    text: "Ordered the velvet shawl for my sister’s wedding and received so many compliments. Packaging was lovely too.",
    product: "Zohra Velvet Shawl",
    approved: false,
  },
  {
    name: "Usman Malik",
    rating: 4,
    text: "Good quality wash and wear, exactly as described. The WhatsApp ordering process was quick and simple.",
    product: "Zulfiqar Wash & Wear",
    approved: false,
  },
].map((r, i) => ({
  id: uid(),
  createdAt: new Date(Date.now() - i * 86400000 * 6).toISOString(),
  ...r,
}));

const settings = {
  storeName: "Meri Bulbul",
  tagline: "The Fabric House",
  whatsapp: "918091055732",
  phone: "8091055732",
  email: "hello@meribulbul.com",
  address: "12-C, M.M. Alam Road, Gulberg III, Lahore",
  hours: "Mon – Sat · 11:00 am – 9:00 pm",
  instagram: "https://instagram.com/meribulbul",
  facebook: "",
  mapUrl: "https://maps.google.com/?q=Gulberg+III+Lahore",
  announcement:
    "Complimentary stitching consultation on orders above Rs 15,000",
  established: "2016",
};

function build() {
  return {
    settings,
    admin: {
      id: uid(),
      email: "admin@meribulbul.com",
      passwordHash: bcrypt.hashSync("Bulbul@123", 10),
      createdAt: now,
    },
    products,
    reviews,
  };
}

function seed({ force = false } = {}) {
  const existing = db.read();
  if (existing && !force) return existing;
  const data = build();
  db.write(data);
  return data;
}

if (require.main === module) {
  const force = process.argv.includes("--force");
  seed({ force });
  console.log(`[seed] Database written to ${db.DB_FILE}`);
  console.log("[seed] Admin login: admin@meribulbul.com / Bulbul@123");
}

module.exports = { seed, build };
