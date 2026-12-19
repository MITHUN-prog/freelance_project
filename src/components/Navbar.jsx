import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User, X, Lock } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FREE_DELIVERY_ABOVE, SHOP } from '../config';
import { inr } from '../lib/format';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/category/nighties', label: 'Nighties' },
  { to: '/category/tops', label: 'Tops' },
  { to: '/category/maxis', label: 'Maxis' },
  { to: '/category/quad-sets', label: 'Quad Sets' },
  { to: '/new-arrivals', label: 'New Arrivals' },
];

export function Logo({ light = false }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Shanmuga Silks home">
      <span
        className={`grid h-10 w-10 place-items-center rounded-full font-display text-lg font-bold shadow-soft transition group-hover:rotate-6 ${
          light ? 'bg-gold text-maroon-900' : 'bg-maroon-700 text-gold-light'
        }`}
      >
        S
      </span>
      <span className="leading-none">
        <span className={`block font-display text-xl font-bold tracking-wide sm:text-2xl ${light ? 'text-white' : 'text-maroon-800'}`}>
          Shanmuga Silks
        </span>
        <span className={`mt-1 block text-[10px] font-semibold uppercase tracking-[0.32em] ${light ? 'text-gold-light' : 'text-gold-dark'}`}>
          Attur · Tamil Nadu
        </span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const { cartCount, wishlist } = useStore();
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const nav = useNavigate();
  const loc = useLocation();

  useEffect(() => {
    setOpen(false);
    setSearching(false);
  }, [loc.pathname]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    nav(`/search?q=${encodeURIComponent(q.trim())}`);
    setQ('');
  };

  return (
    <header className="sticky top-0 z-50">
      {/* announcement strip */}
      <div className="bg-maroon-800 text-[11px] text-maroon-100 sm:text-xs">
        <div className="container-x flex items-center justify-between py-2">
          <p className="truncate">
            <span className="text-gold-light">✦</span> Free delivery on orders above {inr(FREE_DELIVERY_ABOVE)} · Order on WhatsApp too
          </p>
          <Link to="/admin/login" className="ml-4 flex shrink-0 items-center gap-1 text-maroon-200/80 transition hover:text-white">
            <Lock size={11} /> Admin
          </Link>
        </div>
      </div>

      <div className={`border-b border-sand/70 bg-cream/90 backdrop-blur-md transition-shadow ${scrolled ? 'shadow-card' : ''}`}>
        <div className="container-x flex h-[68px] items-center justify-between gap-4 lg:h-[76px]">
          <button className="grid h-10 w-10 place-items-center rounded-full hover:bg-maroon-50 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>

          <Logo />

          <nav className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive ? 'text-maroon-700' : 'text-ink/70 hover:text-maroon-700'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    <span
                      className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded bg-gold transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button onClick={() => setSearching((s) => !s)} aria-label="Search" className="grid h-10 w-10 place-items-center rounded-full text-maroon-800 hover:bg-maroon-50">
              <Search size={20} />
            </button>
            <Link to="/wishlist" aria-label="Wishlist" className="relative hidden h-10 w-10 place-items-center rounded-full text-maroon-800 hover:bg-maroon-50 sm:grid">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-maroon-900">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link to="/account" aria-label="Account" className="grid h-10 w-10 place-items-center rounded-full text-maroon-800 hover:bg-maroon-50">
              <User size={20} />
            </Link>
            <Link to="/cart" aria-label="Cart" className="relative grid h-10 w-10 place-items-center rounded-full text-maroon-800 hover:bg-maroon-50">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span key={cartCount} className="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] animate-pop place-items-center rounded-full bg-maroon-700 px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* search drawer */}
        <div className={`overflow-hidden transition-all duration-300 ${searching ? 'max-h-24 border-t border-sand/70' : 'max-h-0'}`}>
          <form onSubmit={submit} className="container-x flex items-center gap-3 py-4">
            <Search size={18} className="text-ink/40" />
            <input
              autoFocus={searching}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search nighties, tops, maxis, quad sets, fabrics…"
              className="flex-1 bg-transparent text-sm placeholder:text-ink/40 sm:text-base"
            />
            <button className="btn-primary btn-sm" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 animate-fadeIn bg-maroon-900/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-[82%] max-w-sm animate-slideLeft flex-col bg-cream p-6 shadow-2xl">
            <div className="mb-8 flex items-center justify-between">
              <Logo />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-9 w-9 place-items-center rounded-full hover:bg-maroon-50">
                <X size={20} />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-medium ${isActive ? 'bg-maroon-700 text-white' : 'text-ink/80 hover:bg-maroon-50'}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <NavLink to="/wishlist" className="rounded-xl px-4 py-3 text-base font-medium text-ink/80 hover:bg-maroon-50">
                Wishlist ({wishlist.length})
              </NavLink>
              <NavLink to="/account" className="rounded-xl px-4 py-3 text-base font-medium text-ink/80 hover:bg-maroon-50">
                Track Order
              </NavLink>
            </nav>
            <div className="mt-auto border-t border-sand pt-5 text-xs text-ink/55">
              <p className="font-semibold text-maroon-800">{SHOP.name}</p>
              <p>{SHOP.city}</p>
              <Link to="/admin/login" className="mt-3 inline-flex items-center gap-1 text-ink/40 hover:text-maroon-700">
                <Lock size={11} /> Admin
              </Link>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
