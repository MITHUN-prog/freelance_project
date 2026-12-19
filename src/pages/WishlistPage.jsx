import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

export default function WishlistPage() {
  const { products, wishlist } = useStore();
  const list = products.filter((p) => wishlist.includes(p.id));
  return (
    <div className="container-x py-12 sm:py-16">
      <div className="mb-10 text-center">
        <span className="eyebrow">Saved for later</span>
        <h1 className="mt-2 text-4xl font-semibold text-maroon-800">My Wishlist</h1>
      </div>
      {list.length ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="card mx-auto grid max-w-lg place-items-center gap-4 px-6 py-16 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-maroon-50 text-maroon-600">
            <Heart size={28} />
          </span>
          <p className="font-display text-2xl text-maroon-800">Your wishlist is empty</p>
          <p className="text-sm text-ink/60">Tap the heart on any product to save it here.</p>
          <Link to="/new-arrivals" className="btn-primary">Discover New Arrivals</Link>
        </div>
      )}
    </div>
  );
}
