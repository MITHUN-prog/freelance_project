import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ChevronRight, Heart, MessageCircle, Minus, Plus, RotateCcw, ShieldCheck, ShoppingBag, Star, Truck, Zap } from 'lucide-react';
import ProductImage, { galleryCount } from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, FREE_DELIVERY_ABOVE } from '../config';
import { discountPct, inr } from '../lib/format';
import { enquiryLink } from '../lib/whatsapp';

export default function ProductDetail() {
  const { id } = useParams();
  const { products, addToCart, toggleWishlist, wishlist, showToast } = useStore();
  const nav = useNavigate();
  const product = products.find((p) => p.id === id);

  const [view, setView] = useState(0);
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('desc');
  const [err, setErr] = useState(false);

  useEffect(() => {
    setView(0);
    setColorIdx(0);
    setSize('');
    setQty(1);
    setErr(false);
  }, [id]);

  if (!product) return <Navigate to="/404" replace />;

  const cat = CATEGORIES.find((c) => c.slug === product.category);
  const color = product.colors[colorIdx] || product.colors[0];
  const pct = discountPct(product.mrp, product.price);
  const wished = wishlist.includes(product.id);
  const out = product.stock <= 0;
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const add = (goCheckout) => {
    if (!size) {
      setErr(true);
      showToast('Please select a size', 'error');
      return;
    }
    addToCart(product.id, { size, color: color.name, qty });
    if (goCheckout) nav('/checkout');
    else showToast(`Added ${qty} × ${product.name} to cart`);
  };

  return (
    <div className="container-x py-8 sm:py-12">
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-ink/55">
        <Link to="/" className="hover:text-maroon-700">Home</Link>
        <ChevronRight size={12} />
        <Link to={`/category/${product.category}`} className="hover:text-maroon-700">{cat?.name}</Link>
        <ChevronRight size={12} />
        <span className="text-maroon-700">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        {/* gallery */}
        <div className="flex flex-col-reverse gap-4 sm:flex-row">
          <div className="no-scrollbar flex gap-3 overflow-x-auto sm:flex-col sm:overflow-visible">
            {Array.from({ length: galleryCount(product) }).map((_, i) => (
              <button
                key={i}
                onClick={() => setView(i)}
                aria-label={`View ${i + 1}`}
                className={`h-20 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-24 sm:w-[76px] ${
                  view === i ? 'border-maroon-700 shadow-soft' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <ProductImage product={product} view={i} color={color.hex} />
              </button>
            ))}
          </div>
          <div className="relative flex-1 self-start overflow-hidden rounded-3xl bg-beige shadow-card">
            <div key={`${view}-${colorIdx}`} className="aspect-[4/5] animate-fadeIn">
              <ProductImage product={product} view={view} color={color.hex} />
            </div>
            {pct > 0 && (
              <span className="absolute left-4 top-4 rounded-full bg-maroon-700 px-3 py-1.5 text-xs font-bold text-white shadow">{pct}% OFF</span>
            )}
          </div>
        </div>

        {/* info */}
        <div>
          <p className="eyebrow">{cat?.name}</p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight text-maroon-900 sm:text-4xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1 rounded-full bg-gold-light/50 px-2.5 py-1 font-semibold text-maroon-800">
              <Star size={13} className="fill-gold text-gold" /> {product.rating}
            </span>
            <span className="text-ink/55">{product.reviews} reviews</span>
            <span className="text-ink/30">|</span>
            <span className={out ? 'font-semibold text-red-600' : product.stock < 8 ? 'font-semibold text-orange-600' : 'font-semibold text-emerald-700'}>
              {out ? 'Out of stock' : product.stock < 8 ? `Only ${product.stock} left` : 'In stock'}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-4xl font-bold text-maroon-700">{inr(product.price)}</span>
            {pct > 0 && (
              <>
                <span className="text-lg text-ink/45 line-through">{inr(product.mrp)}</span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">Save {pct}%</span>
              </>
            )}
          </div>
          <p className="mt-1 text-xs text-ink/50">Inclusive of all taxes</p>

          <p className="mt-6 text-[15px] leading-relaxed text-ink/75">{product.description}</p>

          <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-beige/70 px-4 py-3">
              <p className="text-[11px] uppercase tracking-wider text-ink/50">Fabric</p>
              <p className="font-semibold text-maroon-800">{product.fabric}</p>
            </div>
            <div className="rounded-2xl bg-beige/70 px-4 py-3">
              <p className="text-[11px] uppercase tracking-wider text-ink/50">Category</p>
              <p className="font-semibold text-maroon-800">{cat?.name}</p>
            </div>
          </div>

          {/* colour */}
          <div className="mt-7">
            <p className="label">Colour: <span className="normal-case tracking-normal text-maroon-800">{color.name}</span></p>
            <div className="flex flex-wrap gap-3">
              {product.colors.map((c, i) => (
                <button
                  key={c.name}
                  onClick={() => setColorIdx(i)}
                  title={c.name}
                  aria-label={c.name}
                  className={`h-10 w-10 rounded-full border-2 border-white shadow ring-2 transition hover:scale-110 ${colorIdx === i ? 'ring-maroon-700' : 'ring-sand'}`}
                  style={{ background: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* size */}
          <div className="mt-6">
            <p className={`label ${err ? '!text-red-600' : ''}`}>Size {err && '— please select'}</p>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSize(s);
                    setErr(false);
                  }}
                  className={`min-w-[3.25rem] rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                    size === s ? 'border-maroon-700 bg-maroon-700 text-white shadow-soft' : 'border-sand bg-white text-ink/75 hover:border-maroon-400'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* qty + actions */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full border border-sand bg-white">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-11 w-11 place-items-center rounded-full hover:bg-maroon-50" aria-label="Decrease">
                <Minus size={16} />
              </button>
              <span className="w-8 text-center font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(10, q + 1))} className="grid h-11 w-11 place-items-center rounded-full hover:bg-maroon-50" aria-label="Increase">
                <Plus size={16} />
              </button>
            </div>
            <button
              onClick={() => toggleWishlist(product.id)}
              className="grid h-11 w-11 place-items-center rounded-full border border-sand bg-white text-maroon-700 transition hover:border-maroon-400"
              aria-label="Wishlist"
            >
              <Heart size={18} className={wished ? 'fill-maroon-700' : ''} />
            </button>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button disabled={out} onClick={() => add(false)} className="btn-outline py-3.5">
              <ShoppingBag size={17} /> Add to Cart
            </button>
            <button disabled={out} onClick={() => add(true)} className="btn-primary py-3.5">
              <Zap size={17} /> Buy Now
            </button>
          </div>
          <a
            href={enquiryLink(`Hi Shanmuga Silks, I'm interested in "${product.name}" (${inr(product.price)}). Is it available?`)}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#178a45] hover:underline"
          >
            <MessageCircle size={16} /> Ask about this product on WhatsApp
          </a>

          <ul className="mt-7 grid gap-3 border-t border-sand pt-6 text-sm text-ink/70 sm:grid-cols-3">
            <li className="flex items-center gap-2"><Truck size={18} className="text-gold-dark" /> Free delivery {inr(FREE_DELIVERY_ABOVE)}+</li>
            <li className="flex items-center gap-2"><RotateCcw size={18} className="text-gold-dark" /> Easy exchange</li>
            <li className="flex items-center gap-2"><ShieldCheck size={18} className="text-gold-dark" /> Quality checked</li>
          </ul>

          {/* tabs */}
          <div className="mt-8">
            <div className="flex gap-6 border-b border-sand">
              {[['desc', 'Details'], ['care', 'Care'], ['ship', 'Delivery']].map(([k, l]) => (
                <button key={k} onClick={() => setTab(k)} className={`-mb-px border-b-2 pb-3 text-sm font-semibold transition ${tab === k ? 'border-maroon-700 text-maroon-700' : 'border-transparent text-ink/50 hover:text-ink'}`}>
                  {l}
                </button>
              ))}
            </div>
            <div className="pt-4 text-sm leading-relaxed text-ink/70">
              {tab === 'desc' && (
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Fabric: {product.fabric}</li>
                  {product.includes && <li>Includes: {product.includes}</li>}
                  <li>Available sizes: {product.sizes.join(', ')}</li>
                  <li>Colours: {product.colors.map((c) => c.name).join(', ')}</li>
                </ul>
              )}
              {tab === 'care' && <p>{product.care || 'Gentle wash in cold water. Dry in shade.'}</p>}
              {tab === 'ship' && (
                <p>
                  We deliver across Tamil Nadu. Orders above {inr(FREE_DELIVERY_ABOVE)} ship free; otherwise a small delivery fee applies. Local Attur
                  orders are usually delivered within 1–2 working days.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <SectionHeading eyebrow="You may also like" title={`More ${cat?.name}`} />
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
