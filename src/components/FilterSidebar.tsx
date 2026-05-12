import { categories } from '../data/products';

interface FilterState {
  categories: string[];
  brands: string[];
  minRating: number;
  inStockOnly: boolean;
  maxPrice: number;
}

interface FilterSidebarProps {
  brands: string[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

export default function FilterSidebar({ brands, filters, setFilters }: FilterSidebarProps) {
  const toggle = (key: 'categories' | 'brands', value: string) =>
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(value) ? prev[key].filter((item) => item !== value) : [...prev[key], value],
    }));

  return (
    <aside className="space-y-4 rounded-xl bg-bg-mid p-4 text-white shadow-card">
      <div><h4 className="font-semibold">Category</h4>{categories.map((c) => <label key={c} className="mt-2 block text-sm"><input className="mr-2" type="checkbox" checked={filters.categories.includes(c)} onChange={() => toggle('categories', c)} />{c}</label>)}</div>
      <div><h4 className="font-semibold">Brand</h4>{brands.map((b) => <label key={b} className="mt-2 block text-sm"><input className="mr-2" type="checkbox" checked={filters.brands.includes(b)} onChange={() => toggle('brands', b)} />{b}</label>)}</div>
      <div><h4 className="font-semibold">Max Price: Rs.{filters.maxPrice.toLocaleString('en-IN')}</h4><input type="range" min={5000} max={200000} value={filters.maxPrice} onChange={(e) => setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))} className="w-full" /></div>
      <div><h4 className="font-semibold">Minimum Rating</h4><select className="mt-2 w-full rounded bg-white p-2 text-text-primary" value={filters.minRating} onChange={(e) => setFilters((prev) => ({ ...prev, minRating: Number(e.target.value) }))}><option value={0}>All</option><option value={4}>4★ and above</option><option value={4.5}>4.5★ and above</option></select></div>
      <label className="block text-sm"><input className="mr-2" type="checkbox" checked={filters.inStockOnly} onChange={(e) => setFilters((prev) => ({ ...prev, inStockOnly: e.target.checked }))} />In Stock only</label>
    </aside>
  );
}
