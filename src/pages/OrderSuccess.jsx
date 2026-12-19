import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Check, Copy, MessageCircle, PackageSearch } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { inr, fmtDate } from '../lib/format';
import { buildOrderMessage, waLink } from '../lib/whatsapp';

export default function OrderSuccess() {
  const { id } = useParams();
  const { state } = useLocation();
  const { orders, showToast } = useStore();
  const order = state?.order || orders.find((o) => o.id === id);
  const [copied, setCopied] = useState(false);

  if (!order) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="text-3xl text-maroon-800">Order not found</h1>
        <Link to="/account" className="btn-primary mt-6">Track an order</Link>
      </div>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(order.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast('Copy not supported — please note the ID down', 'error');
    }
  };

  return (
    <div className="container-x py-12 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <div className="card overflow-hidden text-center">
          <div className="bg-gradient-to-br from-maroon-700 to-maroon-900 px-6 py-10 text-white">
            <span className="mx-auto grid h-16 w-16 animate-pop place-items-center rounded-full bg-gold text-maroon-900"><Check size={34} strokeWidth={3} /></span>
            <h1 className="mt-5 text-3xl font-semibold sm:text-4xl">Thank you, {order.customerName.split(' ')[0]}!</h1>
            <p className="mt-2 text-sm text-maroon-100/85">
              Your order has been received{order.channel === 'WhatsApp' ? ' — please send the WhatsApp message to confirm' : ''}.
            </p>
          </div>

          <div className="px-6 py-8 sm:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-ink/50">Your Order ID</p>
            <div className="mx-auto mt-3 flex w-fit items-center gap-3 rounded-2xl border-2 border-dashed border-gold bg-gold-light/25 px-6 py-3">
              <span className="font-display text-4xl font-bold tracking-wider text-maroon-800">{order.id}</span>
              <button onClick={copy} aria-label="Copy order ID" className="grid h-9 w-9 place-items-center rounded-full bg-white text-maroon-700 shadow transition hover:scale-110">
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
            <p className="mx-auto mt-4 max-w-md text-sm text-ink/60">
              Save this ID. Quote it with your mobile number when you call or WhatsApp us, or track it on our website.
            </p>

            <div className="mt-8 rounded-2xl bg-beige/60 p-5 text-left text-sm">
              <div className="mb-3 flex justify-between text-xs text-ink/55">
                <span>{fmtDate(order.date, true)}</span>
                <span>{order.paymentMethod}</span>
              </div>
              <ul className="divide-y divide-sand">
                {order.items.map((it, i) => (
                  <li key={i} className="flex justify-between gap-4 py-2.5">
                    <span>
                      <span className="font-semibold text-maroon-900">{it.name}</span>
                      <span className="block text-xs text-ink/55">Size {it.size} · {it.color} · Qty {it.qty}</span>
                    </span>
                    <span className="font-semibold">{inr(it.qty * it.price)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex justify-between border-t border-sand pt-3">
                <span className="font-semibold text-maroon-800">Total {order.delivery === 0 ? '(free delivery)' : `(incl. ${inr(order.delivery)} delivery)`}</span>
                <span className="font-display text-xl font-bold text-maroon-700">{inr(order.amount)}</span>
              </div>
              <p className="mt-4 text-xs text-ink/55">Deliver to: {order.address}, {order.pincode}</p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={waLink(buildOrderMessage(order))} target="_blank" rel="noreferrer" className="btn-whatsapp">
                <MessageCircle size={17} /> {order.channel === 'WhatsApp' ? 'Resend on WhatsApp' : 'Share on WhatsApp'}
              </a>
              <Link to="/account" className="btn-outline"><PackageSearch size={17} /> Track Order</Link>
              <Link to="/" className="btn-ghost">Continue shopping</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
