import { useEffect, useState } from 'react';
import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import { products, FALLBACK_IMAGE } from '../data/products';

const brands = ['Apple', 'Samsung', 'Sony', 'Dell', 'HP', 'OnePlus', 'Bose', 'Lenovo'];

export default function HomePage() {
  const [secondsLeft, setSecondsLeft] = useState(6 * 3600 + 45 * 60 + 12);
  const [loading, setLoading] = useState(true);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = FALLBACK_IMAGE;
  };
  useEffect(() => {
    const timer = setInterval(() => setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);
  const dealProducts = [...products].sort((a, b) => b.discount - a.discount).slice(0, 4);
  const bestSellers = products.filter((p) => p.badge === 'Best Seller');
  const newArrivals = products.filter((p) => p.badge === 'New Launch').slice(0, 4);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="mx-auto max-w-7xl px-4">
      <HeroBanner />
      <section className="mt-6 rounded-xl bg-bg-card p-4 shadow-card">
        <h3 className="heading-font text-xl">Deal of the Day</h3>
        <p className="text-sm text-accent-orange">Ends in {hours}:{minutes}:{seconds}</p>
        <div className="mt-3 grid gap-3 md:grid-cols-4">{loading ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />) : dealProducts.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>
      <section className="mt-6 grid gap-3 md:grid-cols-4">
        {[
          { title: 'Mobiles', image: products[0].image },
          { title: 'Laptops', image: products[4].image },
          { title: 'Audio', image: products[8].image },
          { title: 'Watches', image: products[12].image },
        ].map((c) => (
          <div key={c.title} className="overflow-hidden rounded-xl bg-bg-card p-3 shadow-card transition-all hover:shadow-card-hover">
            <img 
              src={c.image} 
              alt={c.title} 
              onError={handleImageError}
              className="h-28 w-full rounded object-cover transition-transform hover:scale-105" 
            />
            <p className="mt-2 heading-font font-bold text-text-primary">{c.title}</p>
          </div>
        ))}
      </section>
      <section className="mt-6"><h3 className="heading-font text-xl">Best Sellers</h3><div className="mt-3 grid gap-3 md:grid-cols-4">{bestSellers.map((p) => <ProductCard key={p.id} product={p} />)}</div></section>
      <section className="mt-6 rounded-xl bg-bg-card p-4 shadow-card"><h3 className="heading-font text-xl">Top Brands</h3><div className="mt-3 flex flex-wrap gap-3">{brands.map((brand) => <span key={brand} className="rounded-full bg-gray-100 px-4 py-2 text-sm text-text-muted">{brand}</span>)}</div></section>
      <section className="mt-6 grid gap-3 md:grid-cols-4">{['🚚 Free Delivery', '🔄 10-Day Returns', '🔒 Secure Payment', '🛠 1-Year Warranty'].map((f) => <div key={f} className="rounded-xl bg-bg-card p-4 text-center shadow-card">{f}</div>)}</section>
      <section className="mt-6"><h3 className="heading-font text-xl">New Arrivals</h3><div className="mt-3 grid gap-3 md:grid-cols-4">{newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}</div></section>
    </div>
  );
}
