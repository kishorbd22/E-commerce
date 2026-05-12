import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function SearchResultsPage() {
  const [params] = useSearchParams();
  const q = params.get('q')?.toLowerCase() ?? '';

  const results = useMemo(() => products.filter((p) => `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q)), [q]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h2 className="heading-font text-2xl">Search Results for "{q}"</h2>
      {!results.length ? <p className="mt-4 rounded-xl bg-bg-card p-6 shadow-card">No results found. Try "Apple", "Samsung", or "Laptop".</p> : <div className="mt-4 grid gap-3 md:grid-cols-4">{results.map((product) => <ProductCard key={product.id} product={product} />)}</div>}
    </div>
  );
}
