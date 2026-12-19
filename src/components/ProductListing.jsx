import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';
import Reveal from './Reveal';
import { discountPct, inr } from '../lib/format';
import { CATEGORIES } from '../config';

const PRICE_BUCKETS = [
  { id: 'all', label: 'All prices', test: () => true },
  { id: 'u500', label: 'Under ₹500', test: (p) => p.price < 500 },
  { id: '500-800', label: '₹500 – ₹800', test: (p) => p.price >= 500 && p.price <= 800 },
  { id: '800-1200', label: '₹800 – ₹1,200', test: (p) => p.price > 800 && p.price <= 1200 },
  { id: 'o1200', label: 'Above ₹1,200', test: (p) => p.price > 1200 },
];

const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'low', label: 'Price: Low to High' },
  { id: 'high', label: 'Price: High to Low' },
  { id: 'new', label: 'Newest First' },
  { id: 'disc', label: 'Biggest Discount' },
];

function Group({ title, children }) {
  return (
    <div className="border-b border-sand/70 py-5 first:pt-0 last:border-0">
      <h4 className="mb-3 font-sans text-xs font-bold uppercase tracking-widest text-maroon-800">{title}</h4>
      {children}
    </div>
  );
}

export default function ProductListing({ eyebrow, title, description, products, showCategoryTabs = false, activeCategory }) {
  const [sort, setSort] = useState('featured');
  const [sizes, setSizes] = useState([]);
  const [fabrics, setFabrics] = useState([]);
  const [price, setPrice] = useState('all');
  const [open, setOpen] = useState(false);

  const allSizes = useMemo(() => {
    const order = ['S', 'M', 'L', 'XL', 'XXL', '3XL', 'Free Size'];
    return order.filter((s) => products.some((p) => p.sizes.includes(s)));
  }, [products]);
  const allFabrics = useMemo(() => [...new Set(products.map((p) => p.fabric))].sort(), [products]);

  const toggle = (arr, set, v) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const activeCount = sizes.length + fabrics.length + (price !== 'all' ? 1 : 0);
  const clear = () => {
    setSizes([]);
    setFabrics([]);
    setPrice('all');
  };

  const list = useMemo(() => {
    const bucket = PRICE_BUCKETS.find((b) => b.id === price);
    let out = products.filter(
      (p) =>
        (!sizes.length || sizes.some((s) => p.sizes.includes(s))) &&
        (!fabrics.length || fabrics.includes(p.fabric)) &&
        bucket.test(p)
    );
    const idx = (p) => products.indexOf(p);
    switch (sort) {
      case 'low':
        out = [...out].sort((a, b) => a.price - b.price);
        break;
      case 'high':
        out = [...out].sort((a, b) => b.price - a.price);
        break;
      case 'new':
        out = [...out].sort((a, b) => Number(b.isNew) - Number(a.isNew) || idx(a) - idx(b));
        break;
      case 'disc':
        out = [...out].sort((a, b) => discountPct(b.mrp, b.price) - discountPct(a.mrp, a.price));
        break;
      default:
        out = [...out].sort((a, b) => Number(b.isBest) - Number(a.isBest) || idx(a) - idx(b));
    }
    return out;
  }, [products, sizes, fabrics, price, sort]);

  const Filters = (
    <>
      <Group title="Price">
        <div className="space-y-2">
          {PRICE_BUCKETS.map((b) => (
            <label key={b.id} className="flex cursor-pointer items-center gap-2.5 text-sm text-ink/75">
              <input type="radio" name="price" checked={price === b.id} onChange={() => setPrice(b.id)} className="h-4 w-4 accent-maroon-700" />
              {b.label}
            </label>
          ))}
        </div>
      </Group>
      <Group title="Size">
        <div className="flex flex-wrap gap-2">
          {allSizes.map((s) => (
            <button key={s} onClick={() => toggle(sizes, setSizes, s)} className={`chip ${sizes.includes(s) ? 'chip-active' : ''}`}>
              {s}
            </button>
          ))}
        </div>
      </Group>
      <Group title="Fabric">
        <div className="space-y-2">
          {allFabrics.map((f) => (
            <label key={f} className="flex cursor-pointer items-center gap-2.5 text-sm text-ink/75">
              <input type="checkbox" checked={fabrics.includes(f)} onChange={() => toggle(fabrics, setFabrics, f)} className="h-4 w-4 rounded accent-maroon-700" />
              {f}
            </label>
          ))}
        </div>
      </Group>
    </>
  );

  return (
    <>
      {/* banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-maroon-800 via-maroon-700 to-maroon-900 text-white">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-gold/30" />
        <div className="pointer-events-none absolute -right-8 -top-8 h-72 w-72 rounded-full border border-gold/20" />
        <div className="container-x relative py-12 sm:py-16">
          <nav className="mb-4 flex items-center gap-1.5 text-xs text-maroon-200">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight size={12} />
            <span className="text-gold-light">{title}</span>
          </nav>
          {eyebrow && <p className="eyebrow !text-gold-light">{eyebrow}</p>}
          <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">{title}</h1>
          {description && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-maroon-100/85 sm:text-base">{description}</p>}
        </div>
      </section>

      <div className="container-x py-8 sm:py-10">
        {showCategoryTabs && (
          <div className="no-scrollbar mb-8 flex gap-2 overflow-x-auto">
            <Link to="/new-arrivals" className={`chip whitespace-nowrap ${!activeCategory ? 'chip-active' : ''}`}>All</Link>
            {CATEGORIES.map((c) => (
              <Link key={c.slug} to={`/new-arrivals?cat=${c.slug}`} className={`chip whitespace-nowrap ${activeCategory === c.slug ? 'chip-active' : ''}`}>
                {c.name}
              </Link>
            ))}
          </div>
        )}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-ink/60">
            Showing <b className="text-maroon-800">{list.length}</b> of {products.length} products
          </p>
          <div className="flex items-center gap-3">
            <button onClick={() => setOpen(true)} className="btn-outline btn-sm lg:hidden">
              <SlidersHorizontal size={14} /> Filters{activeCount ? ` (${activeCount})` : ''}
            </button>
            <label className="flex items-center gap-2 text-sm">
              <span className="hidden text-ink/55 sm:inline">Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-sand bg-white px-4 py-2 text-sm font-medium text-ink focus:border-maroon-500">
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
          {/* desktop filters */}
          <aside className="hidden lg:block">
            <div className="card sticky top-28 p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-maroon-800">Filters</h3>
                {activeCount > 0 && (
                  <button onClick={clear} className="text-xs font-semibold text-maroon-600 hover:underline">Clear all</button>
                )}
              </div>
              {Filters}
            </div>
          </aside>

          <div>
            {list.length ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
                {list.map((p, i) => (
                  <Reveal key={p.id} delay={(i % 3) * 70}>
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="card grid place-items-center gap-3 px-6 py-20 text-center">
                <p className="font-display text-2xl text-maroon-800">No products match these filters</p>
                <p className="text-sm text-ink/60">Try removing a few filters to see more styles.</p>
                <button onClick={clear} className="btn-primary btn-sm mt-2">Clear filters</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* mobile filter sheet */}
      {open && (
        <div className="fixed inset-0 z-[75] lg:hidden">
          <div className="absolute inset-0 animate-fadeIn bg-maroon-900/50" onClick={() => setOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[85vh] animate-pop flex-col rounded-t-3xl bg-white">
            <div className="flex items-center justify-between border-b border-sand px-5 py-4">
              <h3 className="text-xl text-maroon-800">Filters</h3>
              <button onClick={() => setOpen(false)} aria-label="Close"><X size={20} /></button>
            </div>
            <div className="overflow-y-auto px-5 py-4">{Filters}</div>
            <div className="flex gap-3 border-t border-sand p-4">
              <button onClick={clear} className="btn-outline flex-1">Clear</button>
              <button onClick={() => setOpen(false)} className="btn-primary flex-1">Show {list.length} items</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
