import { useState } from 'react';
import { NavLink, Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, LogOut, Menu, Package, ShoppingCart, Store, Users, X, RotateCcw } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/products', label: 'Products', icon: Package },
];

export default function AdminLayout() {
  const { isAdmin, adminLogout, resetDemoData } = useStore();
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  if (!isAdmin) return <Navigate to="/admin/login" replace />;

  const title = NAV.find((n) => (n.end ? loc.pathname === n.to : loc.pathname.startsWith(n.to)))?.label || 'Admin';

  const Side = (
    <div className="flex h-full flex-col bg-maroon-900 text-maroon-100">
      <div className="border-b border-maroon-700/60 px-6 py-6">
        <p className="font-display text-xl font-bold text-white">Shanmuga Silks</p>
        <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-light">Admin Panel</p>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive ? 'bg-gold text-maroon-900 shadow' : 'text-maroon-100/80 hover:bg-maroon-800 hover:text-white'
              }`
            }
          >
            <Icon size={18} /> {label}
          </NavLink>
        ))}
      </nav>
      <div className="space-y-1 border-t border-maroon-700/60 p-4 text-sm">
        <Link to="/" className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-maroon-100/80 hover:bg-maroon-800 hover:text-white">
          <Store size={17} /> View Store
        </Link>
        <button
          onClick={() => window.confirm('Reset all products, orders and customers to the original demo data?') && resetDemoData()}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-maroon-100/80 hover:bg-maroon-800 hover:text-white"
        >
          <RotateCcw size={17} /> Reset Demo Data
        </button>
        <button onClick={adminLogout} className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-maroon-100/80 hover:bg-maroon-800 hover:text-white">
          <LogOut size={17} /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F6F2EC] lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="sticky top-0 hidden h-screen lg:block">{Side}</aside>

      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 animate-fadeIn bg-black/50" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 animate-slideLeft">{Side}</div>
        </div>
      )}

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-sand/70 bg-white/85 px-4 py-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button className="grid h-10 w-10 place-items-center rounded-full hover:bg-maroon-50 lg:hidden" onClick={() => setOpen(true)} aria-label="Menu">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
            <h1 className="text-2xl font-semibold text-maroon-800">{title}</h1>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-ink/55 sm:inline">Signed in as <b className="text-maroon-800">Admin</b></span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-maroon-700 font-bold text-gold-light">A</span>
          </div>
        </header>
        <main className="p-4 sm:p-8">
          <div key={loc.pathname} className="page-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
