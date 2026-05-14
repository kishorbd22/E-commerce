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
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-card border border-border">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider mr-2">Sort By:</span>
            {[
              { label: 'Relevance', value: 'relevance' },
              { label: 'Price: Low to High', value: 'low' },
              { label: 'Price: High to Low', value: 'high' },
              { label: 'Top Rated', value: 'rated' },
              { label: 'Newest', value: 'newest' }
            ].map((opt) => (
              <button 
                key={opt.value} 
                onClick={() => setSort(opt.value)} 
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  sort === opt.value 
                    ? 'bg-accent text-white shadow-lg shadow-accent/20' 
                    : 'bg-gray-100 text-text-muted hover:bg-gray-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <p className="text-sm font-medium text-text-muted">{filtered.length} Products Found</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />) : filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold">No products match your filters</h3>
            <p className="text-text-muted mt-2">Try adjusting your filters or search terms</p>
            <button onClick={() => setFilters({ categories: [], brands: [], minRating: 0, inStockOnly: false, maxPrice: 200000 })} className="mt-6 text-accent font-bold hover:underline">Clear all filters</button>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
