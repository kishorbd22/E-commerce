import { Trash2 } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import type { CartItem as CartItemType } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { formatINR } from '../utils';
import toast from 'react-hot-toast';

export default function CartItem({ item }: { item: CartItemType }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeFromCart = useCartStore((s) => s.removeFromCart);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);

  return (
    <div className="rounded-xl border border-border bg-bg-card p-4 shadow-card">
      <div className="flex gap-3">
        <img src={item.product.image} alt={item.product.name} className="h-20 w-20 rounded object-cover" />
        <div className="flex-1">
          <h3 className="font-semibold">{item.product.name}</h3>
          <p className="text-sm text-text-muted">{item.product.brand} • {item.product.specs.processor}</p>
          <p className="mt-1 text-sm text-badge-green">-{item.product.discount}% discount</p>
          <p className="font-semibold">{formatINR(item.product.price)}</p>
          <div className="mt-2 flex items-center gap-2">
            <button onClick={() => updateQuantity(item.product.id, 'dec')} className="rounded border px-2">-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.product.id, 'inc')} className="rounded border px-2">+</button>
            <button onClick={() => removeFromCart(item.product.id)} className="ml-3 text-badge-red"><Trash2 className="h-4 w-4" /></button>
            <button onClick={() => { toggleWishlist(item.product); toast.success('Saved to wishlist'); }} className="text-sm text-accent">Save to Wishlist</button>
          </div>
        </div>
      </div>
    </div>
  );
}
