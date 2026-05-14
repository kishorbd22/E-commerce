import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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
      <section className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-5">
        {[
          { title: 'Mobiles', image: products[0].image, to: '/products?category=Mobiles' },
          { title: 'Laptops', image: products[4].image, to: '/products?category=Laptops' },
          { title: 'Audio', image: products[8].image, to: '/products?category=Headphones' },
          { title: 'Watches', image: products[12].image, to: '/products?category=Smart%20Watches' },
          { title: 'Accessories', image: products[16].image, to: '/products?category=Accessories' },
        ].map((c) => (
          <Link key={c.title} to={c.to} className="group overflow-hidden rounded-2xl bg-white p-4 shadow-card hover:shadow-card-hover transition-all">
            <div className="overflow-hidden rounded-xl">
              <img 
                src={c.image} 
                alt={c.title} 
                onError={handleImageError}
                className="h-32 w-full object-cover transition-transform duration-500 group-hover:scale-110" 
              />
            </div>
            <p className="mt-3 text-center font-bold text-text-primary group-hover:text-accent transition-colors">{c.title}</p>
          </Link>
        ))}
      </section>

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h3 className="heading-font text-2xl font-bold">Best Sellers</h3>
          <Link to="/products" className="text-sm font-semibold text-accent hover:underline">View All</Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="mt-12 rounded-2xl bg-bg-dark p-8 text-white shadow-card overflow-hidden relative">
        <div className="relative z-10">
          <h3 className="heading-font text-2xl font-bold">Top Brands</h3>
          <div className="mt-6 flex flex-wrap gap-3">
            {brands.map((brand) => (
              <span key={brand} className="rounded-xl bg-white/10 px-6 py-3 text-sm font-medium backdrop-blur-sm hover:bg-white/20 transition-colors border border-white/10">
                {brand}
              </span>
            ))}
          </div>
        </div>
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
      </section>

      <section className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: '🚚', text: 'Free Delivery', sub: 'Orders above Rs.499' },
          { icon: '🔄', text: '10-Day Returns', sub: 'Easy replacement' },
          { icon: '🔒', text: 'Secure Payment', sub: '100% safe checkout' },
          { icon: '🛠', text: '1-Year Warranty', sub: 'Brand warranty' },
        ].map((f) => (
          <div key={f.text} className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-card border border-border">
            <span className="text-3xl mb-3">{f.icon}</span>
            <h4 className="font-bold text-text-primary">{f.text}</h4>
            <p className="text-xs text-text-muted mt-1">{f.sub}</p>
          </div>
        ))}
      </section>

      <section className="mt-12 mb-10">
        <div className="flex items-center justify-between">
          <h3 className="heading-font text-2xl font-bold">New Arrivals</h3>
          <Link to="/products" className="text-sm font-semibold text-accent hover:underline">View All</Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
