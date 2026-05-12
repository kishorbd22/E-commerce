import { ArrowLeft } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import FilterSidebar from '../components/FilterSidebar';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import { products } from '../data/products';

export default function ProductListingPage() {
  const [sort, setSort] = useState('relevance');
  const [loading] = useState(false);
  const [filters, setFilters] = useState({ categories: [] as string[], brands: [] as string[], minRating: 0, inStockOnly: false, maxPrice: 200000 });
  const brands = [...new Set(products.map((item) => item.brand))];

  const filtered = useMemo(() => {
    let data = products.filter((p) => p.price <= filters.maxPrice && p.rating >= filters.minRating);
    if (filters.categories.length) data = data.filter((p) => filters.categories.includes(p.category));
    if (filters.brands.length) data = data.filter((p) => filters.brands.includes(p.brand));
    if (filters.inStockOnly) data = data.filter((p) => p.stock);
    if (sort === 'low') data = [...data].sort((a, b) => a.price - b.price);
    if (sort === 'high') data = [...data].sort((a, b) => b.price - a.price);
    if (sort === 'rated') data = [...data].sort((a, b) => b.rating - a.rating);
    if (sort === 'newest') data = [...data].sort((a, b) => Number(b.badge === 'New Launch') - Number(a.badge === 'New Launch'));
    return data;
  }, [filters, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-5">
      {/* Back to Home */}
      <Link
        to="/"
        id="products-back-home"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#0f1f3d] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <div className="grid gap-4 md:grid-cols-[280px_1fr]">
        <FilterSidebar brands={brands} filters={filters} setFilters={setFilters} />
      <div>
        <div className="mb-4 rounded-xl bg-bg-card p-3 shadow-card">
          {['relevance', 'low', 'high', 'newest', 'rated'].map((value) => (
            <button key={value} onClick={() => setSort(value)} className={`mr-2 rounded-full px-3 py-1 text-sm ${sort === value ? 'bg-accent text-white' : 'bg-gray-100'}`}>
              {value === 'low' ? 'Price Low→High' : value === 'high' ? 'Price High→Low' : value === 'rated' ? 'Top Rated' : value[0].toUpperCase() + value.slice(1)}
            </button>
          ))}
        </div>
        <div className="grid gap-3 md:grid-cols-3">{loading ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />) : filtered.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </div>
      </div>
    </div>
  );
}
