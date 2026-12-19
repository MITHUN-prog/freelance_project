import { seedProducts } from './products';
import { DELIVERY_FEE, FREE_DELIVERY_ABOVE } from '../config';

// Demo customers — fictional names and obviously fake phone numbers.
const CUSTOMERS = [
  { name: 'Lakshmi Priya', mobile: '9000010001', email: 'lakshmi.priya@example.com', address: '14, Gandhi Street, Attur', pincode: '636102' },
  { name: 'Meena Kumari', mobile: '9000010002', email: '', address: '22/3, Bharathi Nagar, Attur', pincode: '636102' },
  { name: 'Divya Bharathi', mobile: '9000010003', email: 'divya.b@example.com', address: '7, Kamarajar Road, Thalaivasal', pincode: '636112' },
  { name: 'Saranya R', mobile: '9000010004', email: '', address: '58, Perumal Koil Street, Attur', pincode: '636102' },
  { name: 'Kavitha Selvam', mobile: '9000010005', email: 'kavitha.s@example.com', address: '3, Anna Nagar, Vazhapadi', pincode: '636115' },
  { name: 'Revathi M', mobile: '9000010006', email: '', address: '91, Salem Main Road, Attur', pincode: '636102' },
  { name: 'Deepa Sundar', mobile: '9000010007', email: 'deepa.sundar@example.com', address: '12, Nehru Street, Aathur', pincode: '636102' },
  { name: 'Nandhini K', mobile: '9000010008', email: '', address: '45, Mettu Street, Kenikarai', pincode: '636102' },
  { name: 'Pavithra S', mobile: '9000010009', email: 'pavithra.s@example.com', address: '6, Vinayagar Koil Street, Attur', pincode: '636102' },
  { name: 'Anitha Raj', mobile: '9000010010', email: '', address: '31, Rajaji Street, Thalaivasal', pincode: '636112' },
];

const byId = Object.fromEntries(seedProducts.map((p) => [p.id, p]));

// [orderNo, daysAgo, customerIdx, [[productId, size, colourIdx, qty], ...], status, payment, channel]
const RAW = [
  [1001, 38, 0, [['p01', 'L', 0, 1], ['p04', 'XL', 1, 1]], 'Delivered', 'Cash on Delivery', 'Online'],
  [1002, 33, 1, [['p13', 'M', 0, 1]], 'Delivered', 'UPI', 'WhatsApp'],
  [1003, 27, 2, [['p19', 'L', 0, 1]], 'Delivered', 'UPI', 'Online'],
  [1004, 22, 3, [['p07', 'M', 1, 2]], 'Delivered', 'Cash on Delivery', 'Online'],
  [1005, 18, 4, [['p03', 'Free Size', 0, 1], ['p02', 'L', 2, 1]], 'Delivered', 'UPI', 'WhatsApp'],
  [1006, 14, 5, [['p15', 'XL', 1, 1]], 'Delivered', 'Cash on Delivery', 'Online'],
  [1007, 11, 0, [['p20', 'L', 1, 1]], 'Delivered', 'UPI', 'Online'],
  [1008, 8, 6, [['p14', 'M', 0, 1], ['p09', 'S', 2, 1]], 'Shipped', 'UPI', 'WhatsApp'],
  [1009, 6, 7, [['p05', 'XXL', 0, 1]], 'Shipped', 'Cash on Delivery', 'Online'],
  [1010, 4, 8, [['p21', 'M', 0, 1]], 'Packed', 'UPI', 'Online'],
  [1011, 3, 9, [['p11', 'L', 0, 1], ['p12', 'M', 1, 1]], 'Confirmed', 'Cash on Delivery', 'WhatsApp'],
  [1012, 2, 3, [['p16', 'M', 0, 1]], 'Pending', 'UPI', 'Online'],
  [1013, 1, 1, [['p17', 'L', 1, 2]], 'Pending', 'Cash on Delivery', 'Online'],
  [1014, 0, 5, [['p01', 'XL', 1, 1], ['p06', 'L', 0, 1]], 'Pending', 'UPI', 'WhatsApp'],
  [1015, 21, 2, [['p10', 'L', 0, 1]], 'Cancelled', 'Cash on Delivery', 'Online'],
];

export function buildSeedOrders() {
  const now = Date.now();
  return RAW.map(([no, ago, ci, items, status, payment, channel]) => {
    const c = CUSTOMERS[ci];
    const lines = items.map(([pid, size, colourIdx, qty]) => {
      const p = byId[pid];
      return {
        productId: pid,
        name: p.name,
        size,
        color: p.colors[colourIdx % p.colors.length].name,
        qty,
        price: p.price,
      };
    });
    const subtotal = lines.reduce((s, l) => s + l.qty * l.price, 0);
    const delivery = subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
    const date = new Date(now - ago * 86400000 - ((no * 7919) % 36000) * 1000 - 3600000).toISOString();
    return {
      id: `SS${no}`,
      customerName: c.name,
      mobile: c.mobile,
      email: c.email,
      address: c.address,
      pincode: c.pincode,
      items: lines,
      subtotal,
      delivery,
      amount: subtotal + delivery,
      paymentMethod: payment,
      channel,
      status,
      date,
      notes: '',
    };
  }).sort((a, b) => new Date(b.date) - new Date(a.date));
}
