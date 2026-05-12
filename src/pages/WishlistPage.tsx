import { Share2 } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';

export default function WishlistPage() {
  const wishlist = useWishlistStore((s) => s.wishlist);
  const removeFromWishlist = useWishlistStore((s) => s.removeFromWishlist);
  const addToCart = useCartStore((s) => s.addToCart);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="heading-font text-2xl">My Wishlist</h2>
        <button className="flex items-center gap-2 rounded border px-3 py-2 text-sm"><Share2 className="h-4 w-4" /> Share wishlist</button>
      </div>
      {!wishlist.length ? <p className="rounded-xl bg-bg-card p-6 shadow-card">No items in wishlist yet.</p> : (
        <div className="grid gap-3 md:grid-cols-4">
          {wishlist.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
              <div className="mt-2 flex gap-2">
                <button onClick={() => addToCart(product)} className="flex-1 rounded bg-accent-orange py-2 text-xs text-white">Move to Cart</button>
                <button onClick={() => removeFromWishlist(product.id)} className="rounded border px-3 py-2 text-xs">Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
