import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { Product } from '../data/products';
import { Link, useNavigate } from 'react-router-dom';
import { formatINR } from '../utils';

interface SearchBarProps {
  products: Product[];
}

export default function SearchBar({ products }: SearchBarProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(timer);
  }, [query]);

  const results = useMemo(
    () =>
      products
        .filter(
          (item) =>
            item.name.toLowerCase().includes(debounced.toLowerCase()) ||
            item.brand.toLowerCase().includes(debounced.toLowerCase())
        )
        .slice(0, 5),
    [debounced, products]
  );

  const recentSearches = JSON.parse(localStorage.getItem('electromart-recent') ?? '[]') as string[];

  const onSubmit = (text: string) => {
    if (!text.trim()) return;
    const updated = [text, ...recentSearches.filter((entry) => entry !== text)].slice(0, 5);
    localStorage.setItem('electromart-recent', JSON.stringify(updated));
    setQuery('');
    navigate(`/search?q=${encodeURIComponent(text)}`);
  };

  return (
    <div className="relative w-full max-w-xl">
      <div className="flex items-center rounded-full bg-white px-4 py-2">
        <Search className="h-4 w-4 text-text-muted" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSubmit(query)}
          className="ml-2 w-full border-none bg-transparent text-sm outline-none"
          placeholder="Search for products, brands and more"
        />
      </div>
      {query && (
        <div className="absolute top-12 z-20 w-full rounded-xl border border-border bg-white p-2 shadow-card">
          {results.length ? (
            results.map((item) => (
              <Link key={item.id} to={`/products/${item.id}`} className="flex items-center gap-3 rounded p-2 hover:bg-gray-100">
                <img src={item.image} alt={item.name} className="h-10 w-10 rounded object-cover" />
                <div className="flex-1">
                  <p className="text-sm text-text-primary">{item.name}</p>
                  <p className="text-xs font-semibold text-accent">{formatINR(item.price)}</p>
                </div>
              </Link>
            ))
          ) : (
            <p className="p-3 text-sm text-text-muted">No results. Try Apple, Samsung, Sony, or Dell.</p>
          )}
        </div>
      )}
    </div>
  );
}
