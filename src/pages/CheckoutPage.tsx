import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useOrderStore } from '../store/orderStore';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const cart = useCartStore((s) => s.cart);
  const clearCart = useCartStore((s) => s.clearCart);
  const placeOrder = useOrderStore((s) => s.placeOrder);

  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0) + 20;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="rounded-xl bg-bg-card p-5 shadow-card">
        <h2 className="heading-font text-2xl">Checkout</h2>
        <p className="mt-1 text-sm text-text-muted">Delivery Address: Bengaluru, Karnataka</p>
        <p className="mt-1 text-sm text-text-muted">Payment: UPI / Card / COD</p>
        <button
          onClick={() => {
            placeOrder(cart, total);
            clearCart();
            navigate('/orders');
          }}
          className="mt-5 rounded bg-accent px-5 py-3 font-semibold text-white"
        >
          Confirm Order
        </button>
      </div>
    </div>
  );
}
