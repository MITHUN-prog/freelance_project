import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Banknote, MessageCircle, Send, Smartphone } from 'lucide-react';
import ProductImage from '../components/ProductImage';
import { OrderTotals } from './CartPage';
import { useStore } from '../context/StoreContext';
import { inr } from '../lib/format';
import { buildOrderMessage, waLink } from '../lib/whatsapp';

const PAYMENTS = [
  { id: 'Cash on Delivery', label: 'Cash on Delivery', icon: Banknote, hint: 'Pay when your order arrives' },
  { id: 'UPI', label: 'UPI / Online', icon: Smartphone, hint: 'We’ll share a UPI link after confirming' },
];

export default function CheckoutPage() {
  const { cartItems, subtotal, delivery, total, placeOrder } = useStore();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', mobile: '', email: '', address: '', pincode: '', notes: '' });
  const [payment, setPayment] = useState('Cash on Delivery');
  const [errors, setErrors] = useState({});

  if (!cartItems.length) return <Navigate to="/cart" replace />;

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (form.name.trim().length < 3) er.name = 'Please enter your full name';
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) er.mobile = 'Enter a valid 10-digit mobile number';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Enter a valid email address';
    if (form.address.trim().length < 10) er.address = 'Please enter your complete delivery address';
    if (!/^\d{6}$/.test(form.pincode.trim())) er.pincode = 'Enter a valid 6-digit pincode';
    setErrors(er);
    return !Object.keys(er).length;
  };

  const submit = (channel) => {
    if (!validate()) {
      document.querySelector('[data-error="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const order = placeOrder(form, { channel, payment });
    if (channel === 'WhatsApp') {
      window.open(waLink(buildOrderMessage(order)), '_blank', 'noopener');
    }
    nav(`/order-success/${order.id}`, { state: { order, channel } });
  };

  // Called as a plain function (not a component) so inputs keep focus while typing.
  const Field = ({ k, label, type = 'text', placeholder, full, area }) => (
    <div key={k} className={full ? 'sm:col-span-2' : ''}>
      <label className="label" htmlFor={k}>{label}</label>
      {area ? (
        <textarea id={k} rows={3} value={form[k]} onChange={set(k)} placeholder={placeholder} className={`input resize-none ${errors[k] ? '!border-red-400' : ''}`} data-error={!!errors[k]} />
      ) : (
        <input id={k} type={type} value={form[k]} onChange={set(k)} placeholder={placeholder} inputMode={k === 'mobile' || k === 'pincode' ? 'numeric' : undefined} maxLength={k === 'mobile' ? 10 : k === 'pincode' ? 6 : undefined} className={`input ${errors[k] ? '!border-red-400' : ''}`} data-error={!!errors[k]} />
      )}
      {errors[k] && <p className="mt-1.5 text-xs font-medium text-red-600">{errors[k]}</p>}
    </div>
  );

  return (
    <div className="container-x py-10 sm:py-14">
      <h1 className="text-3xl font-semibold text-maroon-800 sm:text-4xl">Checkout</h1>
      <p className="mt-1 text-sm text-ink/55">Almost there — tell us where to deliver.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_400px]">
        <div className="space-y-6">
          <section className="card p-6 sm:p-8">
            <h2 className="mb-5 text-xl font-semibold text-maroon-800">1. Delivery Details</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {Field({ k: 'name', label: 'Full name *', placeholder: 'e.g. Lakshmi Priya' })}
              {Field({ k: 'mobile', label: 'Mobile number *', placeholder: '10-digit mobile' })}
              {Field({ k: 'email', label: 'Email (optional)', type: 'email', placeholder: 'you@example.com', full: true })}
              {Field({ k: 'address', label: 'Delivery address *', placeholder: 'House no., street, area, town', full: true, area: true })}
              {Field({ k: 'pincode', label: 'Pincode *', placeholder: '636102' })}
              {Field({ k: 'notes', label: 'Order notes (optional)', placeholder: 'Any special request' })}
            </div>
          </section>

          <section className="card p-6 sm:p-8">
            <h2 className="mb-5 text-xl font-semibold text-maroon-800">2. Payment Method</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {PAYMENTS.map(({ id, label, icon: Icon, hint }) => (
                <label key={id} className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition ${payment === id ? 'border-maroon-700 bg-maroon-50/60' : 'border-sand hover:border-maroon-300'}`}>
                  <input type="radio" name="pay" checked={payment === id} onChange={() => setPayment(id)} className="mt-1 accent-maroon-700" />
                  <span>
                    <span className="flex items-center gap-2 font-semibold text-maroon-900"><Icon size={17} /> {label}</span>
                    <span className="mt-0.5 block text-xs text-ink/55">{hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="card p-6 sm:p-8">
            <h2 className="mb-2 text-xl font-semibold text-maroon-800">3. Place Your Order</h2>
            <p className="mb-5 text-sm text-ink/60">Choose how you’d like to send your order. Either way you’ll get a unique Order ID.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <button onClick={() => submit('Online')} className="btn-primary py-4">
                <Send size={17} /> Place Order Online
              </button>
              <button onClick={() => submit('WhatsApp')} className="btn-whatsapp py-4">
                <MessageCircle size={18} /> Order on WhatsApp
              </button>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ink/50">
              WhatsApp opens with your complete order — product names, quantities, prices and delivery details — ready to send to our team.
            </p>
          </section>
        </div>

        <aside className="card h-fit p-6 lg:sticky lg:top-28">
          <h2 className="mb-5 text-xl font-semibold text-maroon-800">Order Summary</h2>
          <ul className="mb-5 max-h-80 space-y-4 overflow-y-auto pr-1">
            {cartItems.map((i) => {
              const color = i.product.colors.find((c) => c.name === i.color);
              return (
                <li key={i.key} className="flex gap-3">
                  <div className="h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-beige"><ProductImage product={i.product} color={color?.hex} /></div>
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="line-clamp-1 font-semibold text-maroon-900">{i.product.name}</p>
                    <p className="text-xs text-ink/55">Size {i.size} · {i.color}</p>
                    <p className="mt-1 text-xs text-ink/60">Qty {i.qty} × {inr(i.product.price)}</p>
                  </div>
                  <p className="text-sm font-bold text-maroon-700">{inr(i.qty * i.product.price)}</p>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-sand pt-5">
            <OrderTotals subtotal={subtotal} delivery={delivery} total={total} />
          </div>
          <Link to="/cart" className="mt-5 block text-center text-sm font-semibold text-maroon-700 hover:underline">Edit cart</Link>
        </aside>
      </div>
    </div>
  );
}
