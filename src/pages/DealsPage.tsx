import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function DealsPage() {
  const deals = [...products].sort((a, b) => b.discount - a.discount);
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <div className="rounded-xl bg-gradient-to-r from-bg-dark to-bg-mid p-6 text-white shadow-card">
        <h2 className="heading-font text-2xl">Flash Sale</h2>
        <p className="text-sm text-gray-200">Countdown: 03:29:17</p>
      </div>
      <section className="mt-5">
        <h3 className="heading-font text-xl">Deal of the Hour</h3>
        <div className="mt-3 grid gap-3 md:grid-cols-4">{deals.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>
      <section className="mt-5">
        <h3 className="heading-font text-xl">Highest Discounts</h3>
        <div className="mt-3 grid gap-3 md:grid-cols-4">{deals.slice(4, 12).map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    </div>
  );
}
