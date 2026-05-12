import { Heart, ShoppingCart } from 'lucide-react';
import type { Product } from '../data/products';
import { formatINR } from '../utils';
import StarRating from './StarRating';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore((s) => s.addToCart);
  const wishlist = useWishlistStore((s) => s.wishlist);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const wishlisted = wishlist.some((item) => item.id === product.id);

  return (
    <div className="rounded-xl border border-border bg-bg-card p-3 shadow-card">
      <Link to={`/products/${product.id}`}>
        <img src={product.image} alt={product.name} className="h-44 w-full rounded-md object-cover" />
      </Link>
      <div className="mt-3">
        <p className="text-xs text-text-muted">{product.brand}</p>
        <Link to={`/products/${product.id}`} className="line-clamp-1 font-medium text-text-primary">
          {product.name}
        </Link>
        <div className="mt-1 flex items-center justify-between">
          <StarRating rating={product.rating} />
          {product.badge && <span className="rounded-full bg-accent px-2 py-1 text-[10px] text-white">{product.badge}</span>}
        </div>
        <p className="mt-2 text-lg font-semibold text-text-primary">{formatINR(product.price)}</p>
        <p className="text-xs text-text-muted line-through">{formatINR(product.originalPrice)}</p>
        <div className="mt-3 flex gap-2">
          <button
            onClick={() => {
              addToCart(product);
              toast.success('Added to cart ✓');
            }}
            className="flex flex-1 items-center justify-center gap-1 rounded-md bg-accent-orange px-2 py-2 text-xs font-semibold text-white"
          >
            <ShoppingCart className="h-4 w-4" /> Add
          </button>
          <button
            onClick={() => {
              toggleWishlist(product);
              toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist');
            }}
            className="rounded-md border border-border px-3 py-2"
          >
            <Heart className={`h-4 w-4 ${wishlisted ? 'fill-red-500 text-red-500' : 'text-text-muted'}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
