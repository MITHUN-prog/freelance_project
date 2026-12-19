import { CATEGORIES } from '../config';

// ---- Colour library -------------------------------------------------------
const C = {
  rose: { name: 'Rose Pink', hex: '#D9798F' },
  maroon: { name: 'Maroon', hex: '#7B1636' },
  teal: { name: 'Teal', hex: '#1F7A74' },
  navy: { name: 'Navy', hex: '#243B6B' },
  mustard: { name: 'Mustard', hex: '#D9A21B' },
  mint: { name: 'Mint', hex: '#8FCBB5' },
  lavender: { name: 'Lavender', hex: '#A793CF' },
  peach: { name: 'Peach', hex: '#F0A98B' },
  olive: { name: 'Olive', hex: '#6E7F3A' },
  sky: { name: 'Sky Blue', hex: '#7FB2DA' },
  wine: { name: 'Wine', hex: '#5E1A33' },
  coral: { name: 'Coral', hex: '#E5675A' },
  ivory: { name: 'Ivory', hex: '#F2E8D5' },
  charcoal: { name: 'Charcoal', hex: '#3A3A42' },
  emerald: { name: 'Emerald', hex: '#1E7B55' },
  magenta: { name: 'Magenta', hex: '#B3246A' },
  rust: { name: 'Rust', hex: '#B5532A' },
  lilac: { name: 'Lilac', hex: '#C7B3E0' },
  turq: { name: 'Turquoise', hex: '#2FA4A9' },
  blush: { name: 'Blush', hex: '#F2C4CC' },
};

const SIZES = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c.sizes]));
const BG = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c.bg]));

const CARE = {
  nighties: 'Machine wash cold with similar colours. Do not bleach. Dry in shade. Gets softer with every wash.',
  tops: 'Gentle machine wash or hand wash. Dry in shade. Iron on medium heat on the reverse side.',
  maxis: 'Hand wash or gentle cycle in cold water. Dry in shade. Steam iron on low heat.',
  'quad-sets': 'Wash each piece separately in cold water. Dry in shade. Iron on low heat; do not bleach.',
};

const INCLUDES = {
  nighties: 'Full-length nighty with comfortable relaxed fit.',
  tops: 'Single top / tunic.',
  maxis: 'Full-length maxi dress with flared hem.',
  'quad-sets': '4 pieces — Top, Bottom, Dupatta and Shrug.',
};

let n = 0;
const mk = (category, name, fabric, mrp, price, colors, pattern, accent, o = {}) => {
  n += 1;
  return {
    id: `p${String(n).padStart(2, '0')}`,
    category,
    name,
    fabric,
    mrp,
    price,
    sizes: SIZES[category],
    colors,
    pattern,
    accent,
    bg: BG[category],
    stock: 12 + ((n * 7) % 26),
    rating: +(4.1 + ((n * 3) % 9) / 10).toFixed(1),
    reviews: 18 + ((n * 37) % 160),
    isNew: false,
    isBest: false,
    care: CARE[category],
    includes: INCLUDES[category],
    images: [], // admin-uploaded photos (data URLs). Empty → illustrated artwork is used.
    ...o,
  };
};

export const seedProducts = [
  // ---------------- NIGHTIES ----------------
  mk('nighties', 'Rose Bloom Cotton Nighty', 'Pure Cotton', 699, 449, [C.rose, C.mint, C.lavender, C.peach], 'floral', '#FFF4E3', {
    isNew: true, isBest: true,
    description: 'A soft, breathable cotton nighty with a delicate bloom print and lace-trimmed yoke. Light on the skin through Tamil Nadu summers and gentle after every wash.',
  }),
  mk('nighties', 'Sleepy Dots Muslin Nighty', 'Muslin Cotton', 599, 379, [C.sky, C.blush, C.mint], 'dots', '#FFFFFF', {
    isNew: true,
    description: 'Airy double-layer muslin with playful polka dots. Naturally cooling and perfect for warm nights.',
  }),
  mk('nighties', 'Pastel Paisley Satin Nighty', 'Satin Blend', 849, 599, [C.lilac, C.rose, C.teal], 'paisley', '#FDEBD0', {
    isBest: true,
    description: 'A silky-smooth satin-blend nighty with an elegant paisley motif and contrast piping. Gives a graceful drape without feeling heavy.',
  }),
  mk('nighties', 'Daily Comfort Cotton Nighty', 'Soft Cotton', 499, 329, [C.navy, C.maroon, C.olive, C.coral], 'stripes', '#FFF4E3', {
    isBest: true,
    description: 'Your everyday go-to — a simple striped cotton nighty with a relaxed fit and side pockets.',
  }),
  mk('nighties', 'Garden Leaf Feeding Nighty', 'Cotton Blend', 749, 519, [C.olive, C.teal, C.peach], 'leaf', '#F4E8C8', {
    isNew: true,
    description: 'Practical front-zip nighty with a fresh leaf print. Soft, stretchable and easy to care for.',
  }),
  mk('nighties', 'Checkmate Cotton Nighty', 'Pure Cotton', 549, 359, [C.charcoal, C.wine, C.sky], 'check', '#FFFFFF', {
    description: 'Classic gingham checks on skin-friendly cotton. A long-lasting favourite for all seasons.',
  }),

  // ---------------- TOPS ----------------
  mk('tops', 'Jaipur Block Print Cotton Top', 'Cotton', 599, 399, [C.mustard, C.rust, C.teal, C.navy], 'floral', '#FFF4E3', {
    isNew: true, isBest: true,
    description: 'An easy kurti-style top with a hand-block inspired floral print. Pairs beautifully with leggings, palazzos or jeans.',
  }),
  mk('tops', 'Everyday Rayon Tunic', 'Rayon', 549, 349, [C.coral, C.emerald, C.lavender], 'leaf', '#FFF4E3', {
    isBest: true,
    description: 'A fluid rayon tunic with a gentle leaf motif and side slits for easy movement.',
  }),
  mk('tops', 'Striped Linen-Look Shirt Top', 'Cotton Linen', 649, 429, [C.sky, C.blush, C.olive], 'stripes', '#FFFFFF', {
    isNew: true,
    description: 'Smart collared top in a breathable cotton-linen weave. Great for work, college and casual outings.',
  }),
  mk('tops', 'Polka Peplum Crepe Top', 'Crepe', 699, 459, [C.wine, C.navy, C.magenta], 'dots', '#F6D6A0', {
    description: 'A flattering peplum cut in textured crepe with a subtle polka print. Looks festive yet stays comfortable.',
  }),
  mk('tops', 'Paisley Bell Sleeve Top', 'Georgette', 799, 529, [C.turq, C.maroon, C.mustard], 'paisley', '#FDEBD0', {
    isBest: true,
    description: 'Lightweight georgette top with flowing bell sleeves and a paisley border. Effortlessly elegant.',
  }),
  mk('tops', 'Blush Gingham Kurti Top', 'Soft Cotton', 479, 299, [C.blush, C.mint, C.sky], 'check', '#FFFFFF', {
    description: 'A sweet gingham kurti top with pintucks and three-quarter sleeves. Budget friendly and super soft.',
  }),

  // ---------------- MAXIS ----------------
  mk('maxis', 'Emerald Floral Rayon Maxi', 'Rayon', 1199, 799, [C.emerald, C.navy, C.maroon, C.teal], 'floral', '#F6D6A0', {
    isNew: true, isBest: true,
    description: 'A full-flare rayon maxi with a rich floral print, smocked waist and flutter sleeves. Made to twirl.',
  }),
  mk('maxis', 'Sunset Tiered Cotton Maxi', 'Pure Cotton', 1099, 729, [C.coral, C.mustard, C.rose], 'dots', '#FFF4E3', {
    isNew: true,
    description: 'Three-tier cotton maxi in warm sunset shades. Breathable, flattering and perfect for family functions.',
  }),
  mk('maxis', 'Lavender Georgette Maxi', 'Georgette', 1399, 949, [C.lavender, C.sky, C.blush], 'leaf', '#FFFFFF', {
    isBest: true,
    description: 'Dreamy georgette maxi with an inner lining and a soft leaf print. A pretty pick for festive evenings.',
  }),
  mk('maxis', 'Wine Paisley Anarkali Maxi', 'Viscose', 1299, 899, [C.wine, C.navy, C.olive], 'paisley', '#F6D6A0', {
    description: 'Anarkali-style flared maxi with paisley panels and gold-tone trim. Rich, graceful and comfortable.',
  }),
  mk('maxis', 'Boho Stripe Cotton Maxi', 'Cotton Blend', 999, 649, [C.turq, C.peach, C.charcoal], 'stripes', '#FFF4E3', {
    description: 'Easy-breezy striped maxi with side pockets and an adjustable tie waist. Casual all-day wear.',
  }),
  mk('maxis', 'Mulmul Mint Maxi', 'Muslin Cotton', 1149, 769, [C.mint, C.blush, C.mustard], 'floral', '#FFFFFF', {
    isNew: true,
    description: 'Cloud-soft mulmul maxi in fresh pastel tones with delicate florals. Gentle on skin, lovely in motion.',
  }),

  // ---------------- QUAD SETS ----------------
  mk('quad-sets', 'Royal Maroon Quad Set', 'Cotton Silk Blend', 1799, 1299, [C.maroon, C.navy, C.emerald], 'paisley', '#F6D6A0', {
    isNew: true, isBest: true,
    description: 'A festive four-piece set — printed kurta top, straight pants, matching dupatta and a light shrug. Rich colours with a soft cotton-silk feel.',
  }),
  mk('quad-sets', 'Garden Party Quad Set', 'Rayon', 1599, 1099, [C.rose, C.teal, C.lavender], 'floral', '#FFF4E3', {
    isBest: true,
    description: 'Fresh floral four-piece set: A-line top, comfortable bottoms, chiffon-feel dupatta and jacket shrug.',
  }),
  mk('quad-sets', 'Mustard Block Quad Set', 'Cotton', 1499, 999, [C.mustard, C.rust, C.olive], 'check', '#FFF4E3', {
    isNew: true,
    description: 'Earthy block-print cotton set for everyday elegance. Includes top, pants, dupatta and shrug.',
  }),
  mk('quad-sets', 'Teal Leaf Quad Set', 'Georgette Blend', 1899, 1349, [C.teal, C.wine, C.sky], 'leaf', '#F6D6A0', {
    description: 'Lightweight georgette-blend set with leaf print. A complete, coordinated look in one package.',
  }),
  mk('quad-sets', 'Ivory Dots Festive Set', 'Muslin Cotton', 1699, 1199, [C.coral, C.magenta, C.navy], 'dots', '#FFF4E3', {
    isBest: true,
    description: 'Dotted four-piece set with mirror-work style neckline. Soft, breathable and festival ready.',
  }),
  mk('quad-sets', 'Pastel Stripe Co-ord Set', 'Cotton Blend', 1399, 949, [C.blush, C.mint, C.lilac], 'stripes', '#FFFFFF', {
    description: 'A soft pastel co-ord set with contrast piping. Top, pants, dupatta and shrug that mix and match easily.',
  }),
];

export const PATTERNS = ['floral', 'dots', 'stripes', 'check', 'paisley', 'leaf', 'plain'];
