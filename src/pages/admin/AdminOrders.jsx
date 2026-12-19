import { useMemo, useState } from 'react';
import { Eye, MessageCircle, Search, User } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import Modal from '../../components/Modal';
import StatusBadge from '../../components/StatusBadge';
import { ORDER_STATUSES } from '../../config';
import { fmtDate, inr } from '../../lib/format';

export function OrderDetail({ order }) {
  const { updateOrderStatus } = useStore();
  if (!order) return null;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-display text-3xl font-bold text-maroon-800">{order.id}</p>
          <p className="text-xs text-ink/55">{fmtDate(order.date, true)} · via {order.channel}</p>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={order.status} />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="st">Update status</label>
        <div className="flex flex-wrap gap-2" id="st">
          {ORDER_STATUSES.map((s) => (
            <button key={s} onClick={() => updateOrderStatus(order.id, s)} className={`chip ${order.status === s ? 'chip-active' : ''}`}>{s}</button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-beige/60 p-5 text-sm">
        <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-maroon-800"><User size={14} /> Customer</p>
        <p className="font-semibold text-maroon-900">{order.customerName}</p>
        <p className="text-ink/70">📞 {order.mobile}{order.email && ` · ✉ ${order.email}`}</p>
        <p className="mt-1 text-ink/70">{order.address}, {order.pincode}</p>
        {order.notes && <p className="mt-2 text-xs italic text-ink/55">Note: {order.notes}</p>}
        <a href={`https://wa.me/91${order.mobile}?text=${encodeURIComponent(`Hi ${order.customerName}, regarding your Shanmuga Silks order ${order.id}…`)}`} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#178a45] hover:underline">
          <MessageCircle size={14} /> Message customer on WhatsApp
        </a>
      </div>

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-maroon-800">Items</p>
        <ul className="divide-y divide-sand rounded-2xl border border-sand text-sm">
          {order.items.map((it, i) => (
            <li key={i} className="flex justify-between gap-4 px-4 py-3">
              <span>
                <span className="font-semibold text-maroon-900">{it.name}</span>
                <span className="block text-xs text-ink/55">Size {it.size} · {it.color} · Qty {it.qty} × {inr(it.price)}</span>
              </span>
              <span className="font-semibold">{inr(it.qty * it.price)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-3 space-y-1 text-sm">
          <div className="flex justify-between"><dt className="text-ink/60">Subtotal</dt><dd>{inr(order.subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-ink/60">Delivery</dt><dd>{order.delivery ? inr(order.delivery) : 'Free'}</dd></div>
          <div className="flex justify-between border-t border-sand pt-2 font-bold text-maroon-800"><dt>Total · {order.paymentMethod}</dt><dd className="text-lg">{inr(order.amount)}</dd></div>
        </dl>
      </div>
    </div>
  );
}

export default function AdminOrders() {
  const { orders } = useStore();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('All');
  const [openId, setOpenId] = useState(null);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return orders.filter(
      (o) =>
        (status === 'All' || o.status === status) &&
        (!s || o.id.toLowerCase().includes(s) || o.customerName.toLowerCase().includes(s) || o.mobile.includes(s))
    );
  }, [orders, q, status]);
  const open = orders.find((o) => o.id === openId);

  return (
    <div className="space-y-5">
      <div className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by order ID, customer name or mobile…" className="input !pl-11" />
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {['All', ...ORDER_STATUSES].map((s) => (
            <button key={s} onClick={() => setStatus(s)} className={`chip whitespace-nowrap ${status === s ? 'chip-active' : ''}`}>
              {s}
              {s !== 'All' && <span className="ml-1.5 opacity-60">{orders.filter((o) => o.status === s).length}</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-beige/60 text-xs uppercase tracking-wider text-ink/55">
              <tr>
                <th className="px-6 py-3.5">Order ID</th>
                <th className="px-3 py-3.5">Customer</th>
                <th className="px-3 py-3.5">Product</th>
                <th className="px-3 py-3.5">Qty</th>
                <th className="px-3 py-3.5">Amount</th>
                <th className="px-3 py-3.5">Payment</th>
                <th className="px-3 py-3.5">Date</th>
                <th className="px-3 py-3.5">Status</th>
                <th className="px-3 py-3.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-sand/60">
              {list.map((o) => (
                <tr key={o.id} onClick={() => setOpenId(o.id)} className="cursor-pointer transition hover:bg-cream">
                  <td className="px-6 py-4 font-bold text-maroon-800">{o.id}</td>
                  <td className="px-3 py-4"><span className="font-medium">{o.customerName}</span><span className="block text-xs text-ink/45">{o.mobile}</span></td>
                  <td className="max-w-[220px] px-3 py-4">
                    <span className="line-clamp-1">{o.items[0].name}</span>
                    {o.items.length > 1 && <span className="text-xs font-semibold text-maroon-600">+{o.items.length - 1} more</span>}
                  </td>
                  <td className="px-3 py-4">{o.items.reduce((s, i) => s + i.qty, 0)}</td>
                  <td className="px-3 py-4 font-semibold">{inr(o.amount)}</td>
                  <td className="px-3 py-4 text-ink/70">{o.paymentMethod}</td>
                  <td className="px-3 py-4 text-ink/70">{fmtDate(o.date)}</td>
                  <td className="px-3 py-4"><StatusBadge status={o.status} /></td>
                  <td className="px-3 py-4 text-maroon-600"><Eye size={17} /></td>
                </tr>
              ))}
              {!list.length && (
                <tr><td colSpan={9} className="px-6 py-16 text-center text-ink/50">No orders match your search.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!open} onClose={() => setOpenId(null)} title="Order Details">
        <OrderDetail order={open} />
      </Modal>
    </div>
  );
}
