import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Clock, IndianRupee, ShoppingCart, Users } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import StatusBadge from '../../components/StatusBadge';
import { CATEGORIES, OPEN_STATUSES } from '../../config';
import { fmtDate, inr } from '../../lib/format';

function Stat({ icon: Icon, label, value, hint, tone }) {
  return (
    <div className="card p-5 transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex items-start justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink/55">{label}</p>
        <span className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}><Icon size={19} /></span>
      </div>
      <p className="mt-3 font-display text-3xl font-bold text-maroon-900">{value}</p>
      <p className="mt-1 text-xs text-ink/50">{hint}</p>
    </div>
  );
}

export default function Dashboard() {
  const { orders, customers, products } = useStore();
  const live = orders.filter((o) => o.status !== 'Cancelled');
  const revenue = live.reduce((s, o) => s + o.amount, 0);
  const pending = orders.filter((o) => OPEN_STATUSES.includes(o.status)).length;
  const completed = orders.filter((o) => o.status === 'Delivered').length;

  // last 7 days revenue
  const days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (6 - i));
    return d;
  });
  const daily = days.map((d) => {
    const next = new Date(d);
    next.setDate(d.getDate() + 1);
    const amt = live.filter((o) => new Date(o.date) >= d && new Date(o.date) < next).reduce((s, o) => s + o.amount, 0);
    return { label: d.toLocaleDateString('en-IN', { weekday: 'short' }), amt };
  });
  const max = Math.max(...daily.map((d) => d.amt), 1);

  const byCat = CATEGORIES.map((c) => {
    const amt = live.reduce(
      (s, o) => s + o.items.reduce((t, it) => t + (products.find((p) => p.id === it.productId)?.category === c.slug ? it.qty * it.price : 0), 0),
      0
    );
    return { ...c, amt };
  });
  const catMax = Math.max(...byCat.map((c) => c.amt), 1);

  const low = products.filter((p) => p.stock < 10).sort((a, b) => a.stock - b.stock).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Stat icon={Users} label="Total Customers" value={customers.length} hint="Unique mobile numbers" tone="bg-sky-50 text-sky-600" />
        <Stat icon={ShoppingCart} label="Total Orders" value={orders.length} hint={`${orders.filter((o) => o.status === 'Cancelled').length} cancelled`} tone="bg-violet-50 text-violet-600" />
        <Stat icon={IndianRupee} label="Total Revenue" value={inr(revenue)} hint="Excludes cancelled orders" tone="bg-emerald-50 text-emerald-600" />
        <Stat icon={Clock} label="Pending Orders" value={pending} hint="Awaiting delivery" tone="bg-amber-50 text-amber-600" />
        <Stat icon={CheckCircle2} label="Completed" value={completed} hint="Delivered orders" tone="bg-maroon-50 text-maroon-600" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card p-6 lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-maroon-800">Revenue · Last 7 days</h2>
            <span className="text-sm font-semibold text-maroon-700">{inr(daily.reduce((s, d) => s + d.amt, 0))}</span>
          </div>
          <div className="flex h-52 items-end gap-3">
            {daily.map((d) => (
              <div key={d.label} className="group flex flex-1 flex-col items-center gap-2">
                <span className="text-[11px] font-semibold text-maroon-700 opacity-0 transition group-hover:opacity-100">{d.amt ? inr(d.amt) : '–'}</span>
                <div className="flex w-full flex-1 items-end">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-maroon-700 to-maroon-400 transition-all duration-700"
                    style={{ height: `${Math.max(4, Math.round((d.amt / max) * 150))}px`, opacity: d.amt ? 1 : 0.25 }}
                  />
                </div>
                <span className="text-xs text-ink/55">{d.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-6">
          <h2 className="mb-5 text-lg font-semibold text-maroon-800">Sales by Category</h2>
          <ul className="space-y-4">
            {byCat.map((c) => (
              <li key={c.slug}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="font-medium text-ink/80">{c.name}</span>
                  <span className="font-semibold text-maroon-700">{inr(c.amt)}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-sand/70">
                  <div className="h-full rounded-full bg-gradient-to-r from-gold to-maroon-600" style={{ width: `${(c.amt / catMax) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card overflow-hidden lg:col-span-2">
          <div className="flex items-center justify-between px-6 py-5">
            <h2 className="text-lg font-semibold text-maroon-800">Recent Orders</h2>
            <Link to="/admin/orders" className="text-sm font-semibold text-maroon-700 hover:underline">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-beige/60 text-xs uppercase tracking-wider text-ink/55">
                <tr><th className="px-6 py-3">Order</th><th className="px-3 py-3">Customer</th><th className="px-3 py-3">Amount</th><th className="px-3 py-3">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-sand/60">
                {orders.slice(0, 6).map((o) => (
                  <tr key={o.id} className="hover:bg-cream">
                    <td className="px-6 py-3.5"><b className="text-maroon-800">{o.id}</b><span className="block text-xs text-ink/45">{fmtDate(o.date)}</span></td>
                    <td className="px-3 py-3.5">{o.customerName}</td>
                    <td className="px-3 py-3.5 font-semibold">{inr(o.amount)}</td>
                    <td className="px-3 py-3.5"><StatusBadge status={o.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-maroon-800"><AlertTriangle size={18} className="text-amber-500" /> Low Stock</h2>
          {low.length ? (
            <ul className="space-y-3.5">
              {low.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 text-sm">
                  <span className="line-clamp-1 text-ink/80">{p.name}</span>
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${p.stock === 0 ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'}`}>
                    {p.stock === 0 ? 'Out' : `${p.stock} left`}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-ink/55">All products are well stocked. 🎉</p>
          )}
          <Link to="/admin/products" className="btn-outline btn-sm mt-6 w-full">Manage stock</Link>
        </section>
      </div>
    </div>
  );
}
