import { useSearchParams } from 'react-router-dom';
import ProductListing from '../components/ProductListing';
import { useStore } from '../context/StoreContext';

export default function SearchPage() {
  const { products } = useStore();
  const [params] = useSearchParams();
  const q = (params.get('q') || '').trim().toLowerCase();
  const list = products.filter((p) =>
    [p.name, p.fabric, p.category.replace('-', ' '), p.description, ...p.colors.map((c) => c.name)]
      .join(' ')
      .toLowerCase()
      .includes(q)
  );
  return (
    <ProductListing
      key={q}
      eyebrow="Search"
      title={q ? `Results for “${params.get('q')}”` : 'All Products'}
      description={list.length ? undefined : 'We couldn’t find a match — try “cotton”, “maxi” or “floral”.'}
      products={list}
    />
  );
}
