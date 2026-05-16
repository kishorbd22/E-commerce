import { ArrowLeft, Search, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import FilterSidebar from '../components/FilterSidebar';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import { products, type ProductCategory } from '../data/products';

const VALID_CATEGORIES: ProductCategory[] = ['Mobiles', 'Laptops', 'Headphones', 'Smart Watches', 'Accessories'];

export default function ProductListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('category') ?? '';
  const urlSearch = searchParams.get('search') ?? '';

  const [sort, setSort] = useState('relevance');
  const [loading] = useState(false);
  const [searchQuery, setSearchQuery] = useState(urlSearch);
  const [filters, setFilters] = useState({
    categories: [] as string[],
    brands: [] as string[],
    minRating: 0,
    inStockOnly: false,
    maxPrice: 250000,
  });

  const brands = [...new Set(products.map((item) => item.brand))];

  // Sync URL category into filter state
  useEffect(() => {
    if (urlCategory && VALID_CATEGORIES.includes(urlCategory as ProductCategory)) {
      setFilters((prev) => ({
        ...prev,
        categories: [urlCategory],
      }));
    } else if (!urlCategory) {
      // If no category in URL, don't auto-select any category
      setFilters((prev) => ({
        ...prev,
        categories: [],
      }));
    }
  }, [urlCategory]);

  // Sync URL search param into local search state
  useEffect(() => {
    setSearchQuery(urlSearch);
  }, [urlSearch]);

  // Clear search handler
  const clearSearch = useCallback(() => {
    setSearchQuery('');
    const newParams = new URLSearchParams(searchParams);
    newParams.delete('search');
    setSearchParams(newParams, { replace: true });
  }, [searchParams, setSearchParams]);

  // Handle search input change — update URL param
  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchQuery(value);
      const newParams = new URLSearchParams(searchParams);
      if (value.trim()) {
        newParams.set('search', value.trim());
      } else {
        newParams.delete('search');
      }
      setSearchParams(newParams, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  const filtered = useMemo(() => {
    let data = [...products];

    // Search filter — match by product name or brand
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      data = data.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (filters.categories.length) {
      data = data.filter((p) => filters.categories.includes(p.category));
    }

    // Brand filter
    if (filters.brands.length) {
      data = data.filter((p) => filters.brands.includes(p.brand));
    }

    // Price filter
    data = data.filter((p) => p.price <= filters.maxPrice);

    // Rating filter
    data = data.filter((p) => p.rating >= filters.minRating);

    // Stock filter
    if (filters.inStockOnly) {
      data = data.filter((p) => p.stock);
    }

    // Sorting
    if (sort === 'low') data.sort((a, b) => a.price - b.price);
    if (sort === 'high') data.sort((a, b) => b.price - a.price);
    if (sort === 'rated') data.sort((a, b) => b.rating - a.rating);
    if (sort === 'newest') data.sort((a, b) => Number(b.badge === 'New Launch') - Number(a.badge === 'New Launch'));

    return data;
  }, [filters, sort, searchQuery]);

  // Build the page title
  const pageTitle = urlCategory
    ? `${urlCategory}`
    : searchQuery.trim()
      ? `Results for "${searchQuery.trim()}"`
      : 'All Products';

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
          {/* Search + Sort bar */}
          <div className="mb-6 flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-card border border-border">
            {/* Inline search */}
            <div className="flex items-center gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input
                  id="product-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search by product name or brand..."
                  className="w-full rounded-full border border-border bg-bg-primary py-2.5 pl-10 pr-10 text-sm outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
                {searchQuery && (
                  <button
                    onClick={clearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-text-muted hover:bg-gray-200 hover:text-text-primary transition-colors"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Sort controls */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider mr-2">Sort By:</span>
                {[
                  { label: 'Relevance', value: 'relevance' },
                  { label: 'Price: Low to High', value: 'low' },
                  { label: 'Price: High to Low', value: 'high' },
                  { label: 'Top Rated', value: 'rated' },
                  { label: 'Newest', value: 'newest' },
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
          </div>

          {/* Page title */}
          <h2 className="heading-font mb-4 text-xl font-bold text-text-primary">{pageTitle}</h2>

          {/* Product grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
              : filtered.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>

          {/* Empty state */}
          {!loading && filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 id="ny6ct7" className="text-xl font-bold text-text-primary">No products found</h3>
              <p className="text-text-muted mt-2">Try adjusting your filters or search terms</p>
              <button
                onClick={() => {
                  setFilters({
                    categories: [],
                    brands: [],
                    minRating: 0,
                    inStockOnly: false,
                    maxPrice: 250000,
                  });
                  clearSearch();
                }}
                className="mt-6 text-accent font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
