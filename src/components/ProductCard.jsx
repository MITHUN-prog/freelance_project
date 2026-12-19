import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, X } from 'lucide-react';
import ProductImage from './ProductImage';
import { useStore } from '../context/StoreContext';
import { discountPct, inr } from '../lib/format';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist, showToast } = useStore();
  const [picking, setPicking] = useState(false);
  const [hover, setHover] = useState(false);
  const pct = discountPct(product.mrp, product.price);
  const wished = wishlist.includes(product.id);
  const out = product.stock <= 0;

  const add = (size) => {
    addToCart(product.id, { size, color: product.colors[0].name, qty: 1 });
    showToast(`${product.name} (${size}) added to cart`);
    setPicking(false);
  };

  return (
    <article
      className="group card overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-soft"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setPicking(false);
      }}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-beige">
        <Link to={`/product/${product.id}`} aria-label={product.name} className="block h-full">
          <div className="h-full transition-transform duration-700 group-hover:scale-105">
            <ProductImage product={product} view={hover && !product.images?.length ? 2 : 0} />
          </div>
        </Link>

        {/* badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {pct > 0 && (
            <span className="rounded-full bg-maroon-700 px-2.5 py-1 text-[11px] font-bold text-white shadow">{pct}% OFF</span>
          )}
          {product.isNew && (
            <span className="rounded-full bg-gold px-2.5 py-1 text-[11px] font-bold text-maroon-900 shadow">NEW</span>
          )}
        </div>

        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-maroon-700 shadow transition hover:scale-110"
        >
          <Heart size={17} className={wished ? 'fill-maroon-700' : ''} />
        </button>

        {/* quick size picker */}
        <div
          className={`absolute inset-x-0 bottom-0 bg-white/95 p-3 backdrop-blur transition-all duration-300 ${
            picking ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'
          }`}
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-maroon-800">Select size</span>
            <button onClick={() => setPicking(false)} aria-label="Close" className="text-ink/50 hover:text-maroon-700">
              <X size={14} />
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {product.sizes.map((s) => (
              <button key={s} onClick={() => add(s)} className="chip hover:bg-maroon-700 hover:text-white">
                {s}
              </button>
            ))}
          </div>
        </div>

        {out && (
          <div className="absolute inset-0 grid place-items-center bg-white/70 text-sm font-semibold tracking-wide text-maroon-800">
            OUT OF STOCK
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="mb-1 flex items-center justify-between text-[11px] uppercase tracking-wider text-ink/50">
          <span>{product.fabric}</span>
          <span className="flex items-center gap-1 normal-case text-ink/70">
            <Star size={12} className="fill-gold text-gold" /> {product.rating}
          </span>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="line-clamp-1 font-display text-lg font-semibold text-maroon-900 transition hover:text-maroon-600">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-[11px] text-ink/55">
          Sizes: <span className="font-medium text-ink/75">{product.sizes.join(' · ')}</span>
        </p>

        <div className="mt-3 flex items-end justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-maroon-700">{inr(product.price)}</span>
            {pct > 0 && <span className="text-xs text-ink/45 line-through">{inr(product.mrp)}</span>}
            {pct > 0 && <span className="text-xs font-semibold text-emerald-700">{pct}% off</span>}
          </div>
        </div>

        <button
          disabled={out}
          onClick={() => setPicking(true)}
          className="btn-outline btn-sm mt-3.5 w-full"
        >
          <ShoppingBag size={15} /> Add to Cart
        </button>
      </div>
    </article>
  );
}
