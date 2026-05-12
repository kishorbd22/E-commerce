import { motion } from 'framer-motion';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import OrderTracker from '../components/OrderTracker';
import { products } from '../data/products';
import { useOrderStore } from '../store/orderStore';
import { formatINR } from '../utils';

export default function OrdersPage() {
  const orders = useOrderStore((s) => s.orders);
  const latest = orders[0];
  const fallbackItems = products.slice(0, 2);
  const fallbackDeliveryDate = useMemo(() => {
    const delivery = new Date();
    delivery.setDate(delivery.getDate() + 3);
    return delivery.toLocaleDateString('en-IN');
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <div className="rounded-xl bg-bg-card p-5 shadow-card">
        <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-5xl text-badge-green">✅</motion.div>
        <h2 className="heading-font mt-3 text-2xl">Order Placed Successfully! 🎉</h2>
        <p className="text-sm text-text-muted">Order ID: #{latest?.id ?? 'ELM-2024-54321'}</p>
        <p className="text-sm text-text-muted">Expected delivery: {latest?.expectedDelivery ?? fallbackDeliveryDate}</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">{(latest?.items.map((i) => i.product) ?? fallbackItems).map((p) => <div key={p.id} className="flex items-center gap-3 rounded border p-2"><img src={p.image} className="h-14 w-14 rounded object-cover" /><div><p>{p.name}</p><p className="text-sm text-text-muted">{formatINR(p.price)}</p></div></div>)}</div>
        <div className="mt-4"><OrderTracker /></div>
        <div className="mt-4 flex flex-wrap gap-2"><Link to="/" className="rounded bg-accent px-4 py-2 text-white">Continue Shopping</Link><button className="rounded border px-4 py-2">Track Order</button><button className="rounded border px-4 py-2">Download Invoice</button></div>
      </div>
      <h3 className="heading-font mt-6 text-xl">Past Orders</h3>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {products.slice(3, 6).map((p, idx) => (
          <div key={p.id} className="rounded-xl bg-bg-card p-3 shadow-card">
            <img src={p.image} className="h-32 w-full rounded object-cover" />
            <p className="mt-2 font-semibold">{p.name}</p>
            <p className="text-xs text-text-muted">Order ID: ELM-2024-1{idx}532 • {new Date().toLocaleDateString('en-IN')}</p>
            <span className={`mt-2 inline-block rounded px-2 py-1 text-xs ${idx % 2 ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-badge-green'}`}>{idx % 2 ? 'Processing' : 'Delivered'}</span>
            <div className="mt-3 flex gap-2"><button className="rounded border px-2 py-1 text-xs">Rate & Review</button><button className="rounded bg-accent px-2 py-1 text-xs text-white">Buy Again</button></div>
          </div>
        ))}
      </div>
    </div>
  );
}
