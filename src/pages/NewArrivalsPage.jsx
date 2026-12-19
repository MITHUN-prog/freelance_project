import { useSearchParams } from 'react-router-dom';
import ProductListing from '../components/ProductListing';
import { useStore } from '../context/StoreContext';

export default function NewArrivalsPage() {
  const { products } = useStore();
  const [params] = useSearchParams();
  const cat = params.get('cat') || '';
  const list = products.filter((p) => p.isNew && (!cat || p.category === cat));
  return (
    <ProductListing
      key={cat}
      eyebrow="Just In"
      title="New Arrivals"
      description="The freshest nighties, tops, maxis and quad sets — straight from our latest collection."
      products={list}
      showCategoryTabs
      activeCategory={cat}
    />
  );
}
