import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { seedProducts } from '../data/products';
import { buildSeedOrders } from '../data/orders';
import { ADMIN_CREDENTIALS, DELIVERY_FEE, FREE_DELIVERY_ABOVE } from '../config';

/**
 * Phase-1 store: everything lives in React state + localStorage so the frontend
 * runs with no backend. In phase 2 each action below maps 1:1 to a Supabase call.
 */
const KEY = 'shanmuga-silks:v1';
const ADMIN_KEY = 'shanmuga-silks:admin';

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
};

export const cartKey = (productId, size, color) => `${productId}|${size}|${color}`;

export function StoreProvider({ children }) {
  const saved = useRef(load()).current;

  const [products, setProducts] = useState(saved?.products ?? seedProducts);
  const [orders, setOrders] = useState(saved?.orders ?? buildSeedOrders());
  const [cart, setCart] = useState(saved?.cart ?? []);
  const [wishlist, setWishlist] = useState(saved?.wishlist ?? []);
  const [isAdmin, setIsAdmin] = useState(() => sessionStorage.getItem(ADMIN_KEY) === '1');
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  // Persist
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ products, orders, cart, wishlist }));
    } catch {
      /* storage full (e.g. many uploaded images) — ignore in demo */
    }
  }, [products, orders, cart, wishlist]);

  const showToast = useCallback((message, tone = 'success') => {
    clearTimeout(toastTimer.current);
    setToast({ message, tone, id: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  // ---------- Cart ----------
  const addToCart = useCallback(
    (productId, { size, color, qty = 1 }) => {
      const key = cartKey(productId, size, color);
      setCart((c) => {
        const found = c.find((i) => i.key === key);
        if (found) return c.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, 10) } : i));
        return [...c, { key, productId, size, color, qty }];
      });
    },
    []
  );
  const removeFromCart = useCallback((key) => setCart((c) => c.filter((i) => i.key !== key)), []);
  const updateQty = useCallback(
    (key, qty) =>
      setCart((c) =>
        qty < 1 ? c.filter((i) => i.key !== key) : c.map((i) => (i.key === key ? { ...i, qty: Math.min(qty, 10) } : i))
      ),
    []
  );
  const clearCart = useCallback(() => setCart([]), []);

  const cartItems = useMemo(
    () =>
      cart
        .map((i) => ({ ...i, product: products.find((p) => p.id === i.productId) }))
        .filter((i) => i.product),
    [cart, products]
  );
  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);
  const subtotal = cartItems.reduce((s, i) => s + i.qty * i.product.price, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  // ---------- Wishlist ----------
  const toggleWishlist = useCallback(
    (id) => {
      setWishlist((w) => {
        const has = w.includes(id);
        showToast(has ? 'Removed from wishlist' : 'Saved to wishlist ♥');
        return has ? w.filter((x) => x !== id) : [...w, id];
      });
    },
    [showToast]
  );

  // ---------- Orders ----------
  const nextOrderId = () => {
    const max = orders.reduce((m, o) => Math.max(m, parseInt(o.id.replace(/\D/g, ''), 10) || 1000), 1000);
    return `SS${max + 1}`;
  };

  const placeOrder = useCallback(
    (customer, { channel, payment }) => {
      const items = cartItems.map((i) => ({
        productId: i.productId,
        name: i.product.name,
        size: i.size,
        color: i.color,
        qty: i.qty,
        price: i.product.price,
      }));
      const order = {
        id: nextOrderId(),
        customerName: customer.name.trim(),
        mobile: customer.mobile.trim(),
        email: customer.email?.trim() || '',
        address: customer.address.trim(),
        pincode: customer.pincode.trim(),
        notes: customer.notes?.trim() || '',
        items,
        subtotal,
        delivery,
        amount: total,
        paymentMethod: payment,
        channel,
        status: 'Pending',
        date: new Date().toISOString(),
      };
      setOrders((o) => [order, ...o]);
      // reduce stock
      setProducts((ps) =>
        ps.map((p) => {
          const bought = items.filter((i) => i.productId === p.id).reduce((s, i) => s + i.qty, 0);
          return bought ? { ...p, stock: Math.max(0, p.stock - bought) } : p;
        })
      );
      setCart([]);
      return order;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cartItems, subtotal, delivery, total, orders]
  );

  const findOrderPublic = useCallback(
    (id, mobile) =>
      orders.find(
        (o) => o.id.toLowerCase() === id.trim().toLowerCase() && o.mobile === mobile.replace(/\D/g, '').slice(-10)
      ) || null,
    [orders]
  );

  const updateOrderStatus = useCallback(
    (id, status) => {
      setOrders((o) => o.map((x) => (x.id === id ? { ...x, status } : x)));
      showToast(`Order ${id} marked ${status}`);
    },
    [showToast]
  );

  // ---------- Customers (derived from orders) ----------
  const customers = useMemo(() => {
    const map = new Map();
    [...orders]
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .forEach((o) => {
        const prev = map.get(o.mobile);
        map.set(o.mobile, {
          mobile: o.mobile,
          name: o.customerName,
          email: o.email || prev?.email || '',
          address: o.address,
          pincode: o.pincode,
          orders: [...(prev?.orders || []), o],
        });
      });
    return [...map.values()]
      .map((c) => ({
        ...c,
        orders: c.orders.sort((a, b) => new Date(b.date) - new Date(a.date)),
        spent: c.orders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + o.amount, 0),
      }))
      .sort((a, b) => new Date(b.orders[0].date) - new Date(a.orders[0].date));
  }, [orders]);

  // ---------- Products (admin) ----------
  const addProduct = useCallback(
    (data) => {
      const id = `p${Date.now().toString(36)}`;
      setProducts((ps) => [{ rating: 4.5, reviews: 0, care: '', includes: '', bg: '#F3E8D3', ...data, id }, ...ps]);
      showToast('Product added');
      return id;
    },
    [showToast]
  );
  const updateProduct = useCallback(
    (id, patch, quiet = false) => {
      setProducts((ps) => ps.map((p) => (p.id === id ? { ...p, ...patch } : p)));
      if (!quiet) showToast('Product updated');
    },
    [showToast]
  );
  const deleteProduct = useCallback(
    (id) => {
      setProducts((ps) => ps.filter((p) => p.id !== id));
      showToast('Product deleted');
    },
    [showToast]
  );

  // ---------- Admin auth ----------
  const adminLogin = useCallback((email, password) => {
    const ok =
      email.trim().toLowerCase() === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password;
    if (ok) {
      sessionStorage.setItem(ADMIN_KEY, '1');
      setIsAdmin(true);
    }
    return ok;
  }, []);
  const adminLogout = useCallback(() => {
    sessionStorage.removeItem(ADMIN_KEY);
    setIsAdmin(false);
  }, []);

  const resetDemoData = useCallback(() => {
    setProducts(seedProducts);
    setOrders(buildSeedOrders());
    setCart([]);
    setWishlist([]);
    showToast('Demo data reset');
  }, [showToast]);

  const value = {
    products,
    orders,
    customers,
    cart,
    cartItems,
    cartCount,
    subtotal,
    delivery,
    total,
    wishlist,
    isAdmin,
    toast,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    toggleWishlist,
    placeOrder,
    findOrderPublic,
    updateOrderStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    adminLogin,
    adminLogout,
    resetDemoData,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
