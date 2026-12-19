import { Navigate, useParams } from 'react-router-dom';
import ProductListing from '../components/ProductListing';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../config';

export default function CategoryPage() {
  const { slug } = useParams();
  const { products } = useStore();
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return <Navigate to="/404" replace />;
  return (
    <ProductListing
      key={slug}
      eyebrow="Collection"
      title={cat.name}
      description={cat.long}
      products={products.filter((p) => p.category === slug)}
    />
  );
}
