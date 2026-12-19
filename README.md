# Shanmuga Silks — Storefront & Admin (Phase 1: Frontend)

Modern e-commerce frontend for **Shanmuga Silks, Attur, Tamil Nadu** — Nighties, Tops, Maxis and Quad Sets only.
Built with React + Vite + Tailwind CSS + React Router + Lucide icons. No backend needed: all data is local mock data.

## Run locally
Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # serve the production build
```

## Admin panel
Open `/admin/login` (small "Admin" link in the top strip and footer).
Demo login: `admin@shanmugasilks.in` / `admin123` (change in `src/config.js`).
Use **Reset Demo Data** in the admin sidebar to restore the sample data.

## Configure
Edit `src/config.js`:
- `WHATSAPP_NUMBER` — your WhatsApp Business number (country code + number, digits only, e.g. `919876543210`)
- `SHOP` — phone, email, address, hours placeholders
- `FREE_DELIVERY_ABOVE`, `DELIVERY_FEE`

## Order flow
Checkout → **Place Order Online** or **Order on WhatsApp** (opens a pre-filled message with items, qty, prices, order ID and customer details).
Every order gets a sequential ID (SS1001, SS1002 …). Customers track orders at `/account` using Order ID + mobile number.

## Structure
```
src/
  config.js            shop settings, categories, statuses
  context/             StoreContext (products, cart, wishlist, orders, admin auth — localStorage)
  data/                seed products, customers & orders
  lib/                 formatters, WhatsApp message builder, image resize
  components/          Navbar, Footer, ProductCard, ProductListing, GarmentArt (SVG imagery), Modal…
  pages/               storefront pages
  pages/admin/         login, layout, dashboard, orders, customers, products
```

Product imagery is drawn as SVG (`GarmentArt`) so there are never broken images and colours update live.
Admin can upload real photos per product; they're resized and stored in the browser.

## Phase 2 (Supabase) — where to plug in
Each action in `StoreContext.jsx` maps to one Supabase call: `products`, `orders`, `order_items`, `customers` tables,
Supabase Auth for the admin (replace `adminLogin`), Storage for product images, and a DB sequence/function for `SS####` order IDs.
Add Row Level Security so customer data is readable only by the authenticated admin.
