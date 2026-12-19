import { useMemo, useState } from 'react';
import { Mail, MapPin, Phone, Search } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import Modal from '../../components/Modal';
import StatusBadge from '../../components/StatusBadge';
import { fmtDate, inr } from '../../lib/format';

export default function AdminCustomers() {
  const { customers } = useStore();
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(null);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return customers.filter((c) => !s || c.name.toLowerCase().includes(s) || c.mobile.includes(s) || (c.email || '').toLowerCase().includes(s));
  }, [customers, q]);
  const open = customers.find((c) => c.mobile === sel);

  return (
    <div className="space-y-5">
      <div className="card p-4">
        <div className="relative sm:max-w-md">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search customers by name, mobile or email…" className="input !pl-11" />
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-beige/60 text-xs uppercase tracking-wider text-ink/55">
              <tr>
                <th className="px-6 py-3.5">Customer</th>
                <th className="px-3 py-3.5">Mobile</th>
                <th className="px-3 py-3.5">Email</th>
                <th className="px-3 py-3.5">Delivery Address</th>
                <th className="px-3 py-3.5">Orders</th>
                <th className="px-3 py-3.5">Total Spent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand/60">
              {list.map((c) => (
                <tr key={c.mobile} onClick={() => setSel(c.mobile)} className="cursor-pointer transition hover:bg-cream">
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-maroon-100 text-sm font-bold text-maroon-700">{c.name[0]}</span>
                      <span className="font-semibold text-maroon-900">{c.name}</span>
                    </span>
                  </td>
                  <td className="px-3 py-4">{c.mobile}</td>
                  <td className="px-3 py-4 text-ink/70">{c.email || <span className="text-ink/30">—</span>}</td>
                  <td className="max-w-[260px] px-3 py-4 text-ink/70"><span className="line-clamp-1">{c.address}, {c.pincode}</span></td>
                  <td className="px-3 py-4"><span className="rounded-full bg-maroon-50 px-2.5 py-1 text-xs font-bold text-maroon-700">{c.orders.length}</span></td>
                  <td className="px-3 py-4 font-semibold">{inr(c.spent)}</td>
                </tr>
              ))}
              {!list.length && <tr><td colSpan={6} className="px-6 py-16 text-center text-ink/50">No customers found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!open} onClose={() => setSel(null)} title="Customer Profile" wide>
        {open && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-maroon-700 font-display text-2xl font-bold text-gold-light">{open.name[0]}</span>
              <div>
                <p className="font-display text-2xl font-semibold text-maroon-900">{open.name}</p>
                <p className="text-sm text-ink/55">{open.orders.length} orders · {inr(open.spent)} spent</p>
              </div>
            </div>
            <div className="grid gap-3 rounded-2xl bg-beige/60 p-5 text-sm sm:grid-cols-2">
              <p className="flex items-center gap-2"><Phone size={15} className="text-gold-dark" /> {open.mobile}</p>
              <p className="flex items-center gap-2"><Mail size={15} className="text-gold-dark" /> {open.email || 'Not provided'}</p>
              <p className="flex items-start gap-2 sm:col-span-2"><MapPin size={15} className="mt-0.5 shrink-0 text-gold-dark" /> {open.address}, {open.pincode}</p>
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-maroon-800">Order history</p>
              <ul className="divide-y divide-sand rounded-2xl border border-sand">
                {open.orders.map((o) => (
                  <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-sm">
                    <span>
                      <b className="text-maroon-800">{o.id}</b>
                      <span className="ml-2 text-xs text-ink/50">{fmtDate(o.date)}</span>
                      <span className="block text-xs text-ink/60">{o.items.map((i) => `${i.name} ×${i.qty}`).join(', ')}</span>
                    </span>
                    <span className="flex items-center gap-3"><b>{inr(o.amount)}</b><StatusBadge status={o.status} /></span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
