import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Heart, MessageCircle, PackageSearch, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { inr, fmtDate } from '../lib/format';
import { enquiryLink } from '../lib/whatsapp';

const STEPS = ['Pending', 'Confirmed', 'Packed', 'Shipped', 'Delivered'];

/** Customer-facing order tracking. Requires Order ID + mobile so no data is exposed publicly. */
export default function AccountPage() {
  const { findOrderPublic, wishlist, cartCount } = useStore();
  const [id, setId] = useState('');
  const [mobile, setMobile] = useState('');
  const [result, setResult] = useState(undefined);

  const submit = (e) => {
    e.preventDefault();
    setResult(findOrderPublic(id, mobile));
  };
  const step = result ? STEPS.indexOf(result.status) : -1;

  return (
    <div className="container-x py-12 sm:py-16">
      <div className="mb-10 text-center">
        <span className="eyebrow">My Account</span>
        <h1 className="mt-2 text-4xl font-semibold text-maroon-800">Track Your Order</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink/60">Enter the Order ID you received (for example SS1014) and the mobile number used for the order.</p>
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_300px]">
        <div>
          <form onSubmit={submit} className="card grid gap-4 p-6 sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:p-8">
            <div>
              <label className="label" htmlFor="oid">Order ID</label>
              <input id="oid" required value={id} onChange={(e) => setId(e.target.value)} placeholder="SS1001" className="input uppercase" />
            </div>
            <div>
              <label className="label" htmlFor="omob">Mobile number</label>
              <input id="omob" required inputMode="numeric" maxLength={10} value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="10-digit mobile" className="input" />
            </div>
            <button className="btn-primary py-3.5"><PackageSearch size={17} /> Track</button>
          </form>

          {result === null && (
            <div className="card mt-6 animate-fadeIn p-6 text-center text-sm">
              <p className="font-semibold text-maroon-800">We couldn’t find that order.</p>
              <p className="mt-1 text-ink/60">Please check the Order ID and mobile number, or message us on WhatsApp.</p>
              <a href={enquiryLink('Hi Shanmuga Silks, I need help finding my order.')} target="_blank" rel="noreferrer" className="btn-whatsapp btn-sm mt-4"><MessageCircle size={15} /> Ask on WhatsApp</a>
            </div>
          )}

          {result && (
            <div className="card mt-6 animate-fadeIn p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-widest text-ink/50">Order</p>
                  <p className="font-display text-3xl font-bold text-maroon-800">{result.id}</p>
                  <p className="text-xs text-ink/55">Placed {fmtDate(result.date, true)}</p>
                </div>
                <span className={`rounded-full px-4 py-1.5 text-sm font-bold ${result.status === 'Cancelled' ? 'bg-red-50 text-red-700' : result.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700' : 'bg-gold-light/50 text-maroon-800'}`}>
                  {result.status}
                </span>
              </div>

              {result.status !== 'Cancelled' && (
                <ol className="my-8 grid grid-cols-5 gap-1">
                  {STEPS.map((s, i) => (
                    <li key={s} className="relative text-center">
                      {i > 0 && <span className={`absolute right-1/2 top-4 h-0.5 w-full ${i <= step ? 'bg-maroon-700' : 'bg-sand'}`} />}
                      <span className={`relative mx-auto grid h-8 w-8 place-items-center rounded-full text-xs font-bold ${i <= step ? 'bg-maroon-700 text-white' : 'bg-sand text-ink/50'}`}>
                        {i <= step ? <Check size={15} /> : i + 1}
                      </span>
                      <span className={`mt-2 block text-[11px] font-medium sm:text-xs ${i <= step ? 'text-maroon-800' : 'text-ink/40'}`}>{s}</span>
                    </li>
                  ))}
                </ol>
              )}

              <ul className="divide-y divide-sand text-sm">
                {result.items.map((it, i) => (
                  <li key={i} className="flex justify-between gap-4 py-3">
                    <span>
                      <span className="font-semibold text-maroon-900">{it.name}</span>
                      <span className="block text-xs text-ink/55">Size {it.size} · {it.color} · Qty {it.qty}</span>
                    </span>
                    <span className="font-semibold">{inr(it.qty * it.price)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex justify-between border-t border-sand pt-4">
                <span className="font-semibold text-maroon-800">Total · {result.paymentMethod}</span>
                <span className="font-display text-xl font-bold text-maroon-700">{inr(result.amount)}</span>
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <Link to="/wishlist" className="card flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-soft">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-maroon-50 text-maroon-700"><Heart size={20} /></span>
            <span><b className="block text-maroon-900">Wishlist</b><span className="text-xs text-ink/55">{wishlist.length} saved item{wishlist.length !== 1 && 's'}</span></span>
          </Link>
          <Link to="/cart" className="card flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-soft">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-maroon-50 text-maroon-700"><ShoppingBag size={20} /></span>
            <span><b className="block text-maroon-900">My Cart</b><span className="text-xs text-ink/55">{cartCount} item{cartCount !== 1 && 's'}</span></span>
          </Link>
          <a href={enquiryLink()} target="_blank" rel="noreferrer" className="card flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-soft">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#1FA855]/10 text-[#1FA855]"><MessageCircle size={20} /></span>
            <span><b className="block text-maroon-900">Need help?</b><span className="text-xs text-ink/55">Chat with us on WhatsApp</span></span>
          </a>
        </aside>
      </div>
    </div>
  );
}
