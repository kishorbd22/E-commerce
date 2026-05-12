import { ArrowLeft, Heart } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { products } from '../data/products';
import StarRating from '../components/StarRating';
import { formatINR } from '../utils';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find((item) => item.id === id);
  const addToCart = useCartStore((s) => s.addToCart);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);

  if (!product) return <div className="mx-auto max-w-7xl p-6">Product not found.</div>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-5">
      {/* Back navigation */}
      <div className="mb-4 flex items-center gap-4">
        <Link
          to="/"
          id="product-detail-back-home"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0f1f3d] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <span className="text-gray-400">|</span>
        <Link
          to="/products"
          id="product-detail-back-products"
          className="text-sm font-medium text-accent hover:underline"
        >
          All Products
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl bg-bg-card p-4 shadow-card">
          <img src={product.image} alt={product.name} className="h-[420px] w-full rounded object-cover transition hover:scale-[1.02]" />
          <div className="mt-3 grid grid-cols-4 gap-2">{Array.from({ length: 4 }).map((_, i) => <img key={i} src={product.image} alt="" className="h-16 w-full rounded object-cover" />)}</div>
        </div>
        <div className="rounded-xl bg-bg-card p-4 shadow-card">
          <p className="text-sm text-text-muted">{product.brand}</p>
          <h1 className="heading-font text-2xl">{product.name}</h1>
          <div className="mt-2 flex items-center gap-2"><StarRating rating={product.rating} /><span className="text-sm text-text-muted">({product.reviewCount} reviews) • Verified Purchases</span></div>
          <p className="mt-3 text-3xl font-bold">{formatINR(product.price)}</p>
          <p className="text-sm text-text-muted line-through">{formatINR(product.originalPrice)}</p>
          <span className="mt-2 inline-block rounded bg-green-100 px-2 py-1 text-xs text-badge-green">{product.discount}% OFF</span>
          <p className={`mt-2 text-sm font-semibold ${product.stock ? 'text-badge-green' : 'text-badge-red'}`}>{product.stock ? 'In Stock' : 'Out of Stock'}</p>
          <p className="mt-2 text-sm">EMI from {formatINR(Math.floor(product.price / 12))}/month</p>
          <div className="mt-4 flex gap-2"><button onClick={() => addToCart(product)} className="flex-1 rounded bg-accent-orange py-3 font-semibold text-white">Add to Cart</button><button className="flex-1 rounded bg-accent py-3 font-semibold text-white">Buy Now</button><button onClick={() => toggleWishlist(product)} className="rounded border p-3"><Heart className="h-5 w-5" /></button></div>
          <table className="mt-4 w-full border border-border text-sm"><tbody>{Object.entries(product.specs).map(([key, value], idx) => <tr key={key} className={idx % 2 ? 'bg-gray-50' : ''}><td className="border p-2 font-medium capitalize">{key}</td><td className="border p-2">{value}</td></tr>)}</tbody></table>
          <p className="mt-3 text-sm text-text-muted">{product.description}</p>
          <div className="mt-3 rounded border border-border p-3 text-sm">Enter PIN code <input className="ml-2 rounded border p-1" defaultValue="560001" /> • Delivery by 3 days</div>
          <div className="mt-2 rounded bg-gray-100 p-3 text-sm">Seller: ElectroMart Retail • 4.7 seller rating</div>
        </div>
      </div>
      <section className="mt-6 rounded-xl bg-bg-card p-4 shadow-card"><h3 className="heading-font text-xl">Customer Reviews</h3>{['Aarav', 'Priya', 'Rahul', 'Neha'].map((name, idx) => <div key={name} className="mt-2 border-b pb-2 text-sm"><p className="font-semibold">{name}</p><p className="text-star">{'★'.repeat(5 - idx % 2)}{'☆'.repeat(idx % 2)}</p><p>Great build quality and value for money.</p></div>)}</section>
      <section className="mt-6"><h3 className="heading-font text-xl">Similar Products</h3><div className="mt-3 grid gap-3 md:grid-cols-4">{products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}</div></section>
    </div>
  );
}
