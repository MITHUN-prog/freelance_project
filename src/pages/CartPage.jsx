import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import ProductImage from '../components/ProductImage';
import { useStore } from '../context/StoreContext';
import { FREE_DELIVERY_ABOVE } from '../config';
import { inr } from '../lib/format';

export function OrderTotals({ subtotal, delivery, total }) {
  return (
    <dl className="space-y-3 text-sm">
      <div className="flex justify-between"><dt className="text-ink/60">Subtotal</dt><dd className="font-semibold">{inr(subtotal)}</dd></div>
      <div className="flex justify-between">
        <dt className="text-ink/60">Delivery</dt>
        <dd className="font-semibold">{delivery === 0 ? <span className="text-emerald-700">FREE</span> : inr(delivery)}</dd>
      </div>
      <div className="flex justify-between border-t border-sand pt-4 text-base">
        <dt className="font-semibold text-maroon-800">Total</dt>
        <dd className="font-display text-2xl font-bold text-maroon-700">{inr(total)}</dd>
      </div>
    </dl>
  );
}

export default function CartPage() {
  const { cartItems, updateQty, removeFromCart, subtotal, delivery, total } = useStore();

  if (!cartItems.length) {
    return (
      <div className="container-x grid place-items-center py-24 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-maroon-50 text-maroon-600"><ShoppingBag size={34} /></span>
        <h1 className="mt-6 text-3xl font-semibold text-maroon-800">Your cart is empty</h1>
        <p className="mt-2 max-w-sm text-sm text-ink/60">Looks like you haven’t added anything yet. Let’s find something you’ll love.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/new-arrivals" className="btn-primary">Shop New Arrivals</Link>
          <Link to="/category/nighties" className="btn-outline">Browse Nighties</Link>
        </div>
      </div>
    );
  }

  const remaining = FREE_DELIVERY_ABOVE - subtotal;

  return (
    <div className="container-x py-10 sm:py-14">
      <h1 className="text-3xl font-semibold text-maroon-800 sm:text-4xl">Shopping Cart</h1>
      <p className="mt-1 text-sm text-ink/55">{cartItems.length} item{cartItems.length > 1 && 's'} in your cart</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          <div className="card flex items-center gap-3 px-5 py-4 text-sm">
            <Truck size={20} className="shrink-0 text-gold-dark" />
            {remaining > 0 ? (
              <p>Add <b className="text-maroon-700">{inr(remaining)}</b> more for <b>free delivery</b>.</p>
            ) : (
              <p className="font-semibold text-emerald-700">You’ve unlocked free delivery 🎉</p>
            )}
            <div className="ml-auto hidden h-2 w-40 overflow-hidden rounded-full bg-sand sm:block">
              <div className="h-full rounded-full bg-gradient-to-r from-gold to-maroon-600 transition-all duration-500" style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY_ABOVE) * 100)}%` }} />
            </div>
          </div>

          {cartItems.map((i) => {
            const color = i.product.colors.find((c) => c.name === i.color);
            return (
              <div key={i.key} className="card flex gap-4 p-3 sm:gap-5 sm:p-4">
                <Link to={`/product/${i.productId}`} className="h-32 w-24 shrink-0 overflow-hidden rounded-xl bg-beige sm:h-36 sm:w-28">
                  <ProductImage product={i.product} color={color?.hex} />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link to={`/product/${i.productId}`} className="line-clamp-2 font-display text-lg font-semibold leading-snug text-maroon-900 hover:text-maroon-600">
                        {i.product.name}
                      </Link>
                      <p className="mt-1 text-xs text-ink/55">{i.product.fabric} · Size {i.size} · {i.color}</p>
                    </div>
                    <button onClick={() => removeFromCart(i.key)} aria-label="Remove" className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink/40 transition hover:bg-red-50 hover:text-red-600">
                      <Trash2 size={17} />
                    </button>
                  </div>
                  <div className="mt-auto flex items-end justify-between pt-3">
                    <div className="flex items-center rounded-full border border-sand">
                      <button onClick={() => updateQty(i.key, i.qty - 1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-maroon-50" aria-label="Decrease"><Minus size={14} /></button>
                      <span className="w-7 text-center text-sm font-semibold">{i.qty}</span>
                      <button onClick={() => updateQty(i.key, i.qty + 1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-maroon-50" aria-label="Increase"><Plus size={14} /></button>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-maroon-700">{inr(i.qty * i.product.price)}</p>
                      {i.qty > 1 && <p className="text-[11px] text-ink/45">{inr(i.product.price)} each</p>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <Link to="/new-arrivals" className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-maroon-700 hover:underline">← Continue shopping</Link>
        </div>

        <aside className="card h-fit p-6 lg:sticky lg:top-28">
          <h2 className="mb-5 text-xl font-semibold text-maroon-800">Order Summary</h2>
          <OrderTotals subtotal={subtotal} delivery={delivery} total={total} />
          <Link to="/checkout" className="btn-primary mt-6 w-full py-3.5">
            Proceed to Checkout <ArrowRight size={16} />
          </Link>
          <p className="mt-3 text-center text-xs text-ink/50">Pay online or order via WhatsApp at checkout</p>
        </aside>
      </div>
    </div>
  );
}
