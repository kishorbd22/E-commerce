import { categories } from '../data/products';
import { formatINR } from '../utils';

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
    <aside className="space-y-6 rounded-2xl bg-white p-6 shadow-card border border-border sticky top-24 h-fit">
      <div>
        <h4 className="font-bold text-text-primary uppercase tracking-wider text-xs mb-4">Category</h4>
        <div className="space-y-2">
          {categories.map((c) => (
            <label key={c} className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={filters.categories.includes(c)} 
                onChange={() => toggle('categories', c)}
                className="w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent"
              />
              <span className={`text-sm transition-colors ${filters.categories.includes(c) ? 'text-accent font-semibold' : 'text-text-muted group-hover:text-text-primary'}`}>{c}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="border-t border-border pt-6">
        <h4 className="font-bold text-text-primary uppercase tracking-wider text-xs mb-4">Brand</h4>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
          {brands.map((b) => (
            <label key={b} className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={filters.brands.includes(b)} 
                onChange={() => toggle('brands', b)}
                className="w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent"
              />
              <span className={`text-sm transition-colors ${filters.brands.includes(b) ? 'text-accent font-semibold' : 'text-text-muted group-hover:text-text-primary'}`}>{b}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="border-t border-border pt-6">
        <h4 className="font-bold text-text-primary uppercase tracking-wider text-xs mb-4 flex justify-between">
          <span>Max Price</span>
          <span className="text-accent">{formatINR(filters.maxPrice)}</span>
        </h4>
        <input 
          type="range" 
          min={5000} 
          max={250000} 
          step={5000}
          value={filters.maxPrice} 
          onChange={(e) => setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))} 
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent" 
        />
        <div className="flex justify-between text-[10px] text-text-muted mt-2 font-bold">
          <span>Rs.5K</span>
          <span>Rs.250K</span>
        </div>
      </div>

      <div className="border-t border-border pt-6">
        <h4 className="font-bold text-text-primary uppercase tracking-wider text-xs mb-4">Minimum Rating</h4>
        <select 
          className="w-full rounded-xl border border-border bg-bg-primary p-3 text-sm font-medium text-text-primary outline-none focus:ring-2 focus:ring-accent/20 transition-all" 
          value={filters.minRating} 
          onChange={(e) => setFilters((prev) => ({ ...prev, minRating: Number(e.target.value) }))}
        >
          <option value={0}>Any Rating</option>
          <option value={4}>4★ & above</option>
          <option value={4.5}>4.5★ & above</option>
        </select>
      </div>

      <div className="border-t border-border pt-6">
        <label className="flex items-center gap-3 cursor-pointer group">
          <input 
            type="checkbox" 
            checked={filters.inStockOnly} 
            onChange={(e) => setFilters((prev) => ({ ...prev, inStockOnly: e.target.checked }))}
            className="w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent"
          />
          <span className="text-sm font-bold text-text-primary uppercase tracking-wider text-xs">In Stock only</span>
        </label>
      </div>
    </aside>
  );
}
