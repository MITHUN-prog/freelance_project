// Central, easy-to-edit shop configuration.
export const SHOP = {
  name: 'Shanmuga Silks',
  tagline: 'Everyday Comfort, Beautifully Styled.',
  city: 'Attur, Tamil Nadu',
  addressLine: 'Main Road, Attur, Salem District, Tamil Nadu 636102',
  phone: '+91 98XXX XXXXX',
  email: 'hello@shanmugasilks.in',
  hours: 'Mon – Sun · 9:30 AM – 9:00 PM',
};

// WhatsApp Business number: country code + number, digits only (no + or spaces).
// Replace this placeholder with the real number before going live.
export const WHATSAPP_NUMBER = '919999999999';

export const FREE_DELIVERY_ABOVE = 999;
export const DELIVERY_FEE = 60;

// Demo-only admin credentials (frontend phase). Replaced by Supabase Auth in phase 2.
export const ADMIN_CREDENTIALS = {
  email: 'admin@shanmugasilks.in',
  password: 'admin123',
};

export const CATEGORIES = [
  {
    slug: 'nighties',
    name: 'Nighties',
    blurb: 'Soft, breathable cotton nightwear for restful nights.',
    long: 'Soft, breathable nightwear in pure cotton, muslin and satin — designed for deep, comfortable sleep.',
    sizes: ['M', 'L', 'XL', 'XXL', 'Free Size'],
    bg: '#F6E3E4',
  },
  {
    slug: 'tops',
    name: 'Tops',
    blurb: 'Easy tunics and kurti tops for everyday style.',
    long: 'Easy, breezy tops and tunics that move from home to market to work without missing a beat.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bg: '#E8EEE6',
  },
  {
    slug: 'maxis',
    name: 'Maxis',
    blurb: 'Flowing full-length maxis made for every occasion.',
    long: 'Flowing, full-length maxis in rayon, georgette and cotton — graceful for festivals, family functions and Sundays.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bg: '#EFE6F3',
  },
  {
    slug: 'quad-sets',
    name: 'Quad Sets',
    blurb: 'Complete four-piece coordinated sets, ready to wear.',
    long: 'Four coordinated pieces — top, bottom, dupatta and shrug — in one thoughtfully matched, ready-to-wear set.',
    sizes: ['M', 'L', 'XL', 'XXL'],
    bg: '#F3E8D3',
  },
];

export const ALL_SIZES = ['S', 'M', 'L', 'XL', 'XXL', '3XL', 'Free Size'];

export const ORDER_STATUSES = ['Pending', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];
export const OPEN_STATUSES = ['Pending', 'Confirmed', 'Packed', 'Shipped'];
