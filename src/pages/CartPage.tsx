import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
import { useCartStore } from '../store/cartStore';
import { formatINR } from '../utils';

export default function CartPage() {
  const cart = useCartStore((s) => s.cart);
  const mrp = cart.reduce((sum, item) => sum + item.product.originalPrice * item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = mrp - total;
  const delivery = total > 499 ? 0 : 80;
  const platform = cart.length ? 20 : 0;
  const final = total + delivery + platform;

  if (!cart.length) {
    return (
      <div className="mx-auto max-w-4xl p-10 text-center">
        <div className="text-6xl">🛒</div>
        <h2 className="heading-font mt-3 text-2xl">Your cart is empty</h2>
        <div className="mt-4 flex justify-center gap-3">
          <Link
            to="/"
            id="cart-back-home"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#0f1f3d] px-5 py-2 text-sm font-medium text-[#0f1f3d] transition-colors hover:bg-[#0f1f3d] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link to="/products" className="inline-block rounded-lg bg-accent px-5 py-2 text-sm font-medium text-white">
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-5">
      {/* Back to Home */}
      <Link
        to="/"
        id="cart-back-home"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#0f1f3d] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <div className="grid gap-4 md:grid-cols-[7fr_3fr]">
        <div className="space-y-3">{cart.map((item) => <CartItem key={item.product.id} item={item} />)}</div>
        <aside className="sticky top-24 h-fit rounded-xl bg-bg-card p-4 shadow-card">
          <h3 className="heading-font text-lg">Price Breakdown</h3>
          <div className="mt-3 space-y-2 text-sm">
            <p className="flex justify-between"><span>MRP Total</span><span>{formatINR(mrp)}</span></p>
            <p className="flex justify-between text-badge-green"><span>Discount</span><span>-{formatINR(discount)}</span></p>
            <p className="flex justify-between"><span>Delivery</span><span>{delivery ? formatINR(delivery) : 'FREE'}</span></p>
            <p className="flex justify-between"><span>Platform Fee</span><span>{formatINR(platform)}</span></p>
            <hr />
            <p className="flex justify-between text-lg font-bold"><span>Total</span><span>{formatINR(final)}</span></p>
            <p className="text-badge-green">You save {formatINR(discount)} on this order</p>
            <Link to="/checkout" className="mt-3 block rounded bg-accent py-3 text-center font-semibold text-white">PLACE ORDER</Link>
            <p className="text-center text-xs text-text-muted">🔒 Secure checkout</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
