export const CATEGORIES = [
  {
    id: 'mens-fabric',
    label: "Men's Fabric",
    short: 'Men',
    blurb: 'Karandi, boski, wool suiting and everyday wash-and-wear — sold by the meter.',
    image: '/images/products/sultanat-karandi.jpg',
    palette: 'slate',
    motif: 'weave',
    type: 'bolt',
  },
  {
    id: 'womens-ethnic',
    label: "Women's Ethnic",
    short: 'Ethnic',
    blurb: 'Chikankari, lawn and organza — effortless pieces for Eid and everyday.',
    image: '/images/products/noor-chikankari.jpg',
    palette: 'ivory',
    motif: 'floral',
    type: 'kurta',
  },
  {
    id: 'womens-casual',
    label: "Women's Casual",
    short: 'Casual',
    blurb: 'Linen, cotton silk and pleated co-ords for the quiet everyday.',
    image: '/images/products/ravi-linen-shirt.jpg',
    palette: 'emerald',
    motif: 'stripe',
    type: 'suit',
  },
  {
    id: 'womens-formal',
    label: "Women's Formal",
    short: 'Formal',
    blurb: 'Embroidered chiffon, raw silk and zari for evenings that matter.',
    image: '/images/products/mehr-chiffon-formal.jpg',
    palette: 'plum',
    motif: 'zari',
    type: 'lehenga',
  },
  {
    id: 'wedding',
    label: 'Wedding Collection',
    short: 'Wedding',
    blurb: 'Bridal zardozi, velvet shawls and gold-threaded nets — made to order.',
    image: '/images/products/shahzadi-bridal-lehenga.jpg',
    palette: 'wine',
    motif: 'velvet',
    type: 'shawl',
  },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

export const SORTS = [
  { id: 'newest', label: 'Newest first' },
  { id: 'price-asc', label: 'Price · low to high' },
  { id: 'price-desc', label: 'Price · high to low' },
  { id: 'name', label: 'A – Z' },
];

export const UNITS = [
  'per meter',
  'per piece',
  '2-piece set',
  '3-piece suit',
  'made to order',
];

export const PALETTE_IDS = [
  'emerald',
  'ivory',
  'wine',
  'rose',
  'midnight',
  'sand',
  'plum',
  'slate',
];

export const MOTIF_IDS = ['plain', 'weave', 'zari', 'floral', 'stripe', 'velvet'];

export const TYPE_IDS = ['bolt', 'kurta', 'lehenga', 'shawl', 'dupatta', 'suit'];

export const MOTIF_LABELS = {
  plain: 'Plain weave',
  weave: 'Fine weave',
  zari: 'Zari dot',
  floral: 'Floral',
  stripe: 'Stripe',
  velvet: 'Velvet',
};

export const TYPE_LABELS = {
  bolt: 'Fabric bolt',
  kurta: 'Kurta',
  lehenga: 'Lehenga',
  shawl: 'Shawl',
  dupatta: 'Dupatta',
  suit: 'Suit / co-ord',
};
