import { Heart, ShoppingCart, Minus, Plus } from 'lucide-react';
import type { Product } from '../data/products';
import { FALLBACK_IMAGE } from '../data/products';
import { formatINR } from '../utils';
import StarRating from './StarRating';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { cart, addToCart, updateQuantity } = useCartStore();
  const wishlist = useWishlistStore((s) => s.wishlist);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const wishlisted = wishlist.some((item) => item.id === product.id);
  const [isAdding, setIsAdding] = useState(false);

  const cartItem = cart.find((item) => item.product.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = FALLBACK_IMAGE;
  };

  return (
    <div className="group rounded-xl border border-border bg-bg-card p-3 shadow-card transition-all duration-300 hover:shadow-card-hover">
      <Link to={`/products/${product.id}`} className="relative block overflow-hidden rounded-md">
        <img
          src={product.image}
          alt={product.name}
          onError={handleImageError}
          className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.badge && (
          <span className="absolute left-2 top-2 rounded-full bg-accent px-2 py-1 text-[10px] font-bold text-white shadow-sm">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="mt-3">
        <p className="text-xs text-text-muted">{product.brand}</p>
        <Link to={`/products/${product.id}`} className="line-clamp-1 font-medium text-text-primary transition-colors hover:text-accent">
          {product.name}
        </Link>
        <div className="mt-1 flex items-center justify-between">
          <StarRating rating={product.rating} />
          <span className="text-[10px] text-text-muted">({product.reviewCount})</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <p className="text-lg font-semibold text-text-primary">{formatINR(product.price)}</p>
          <p className="text-xs text-text-muted line-through opacity-60">{formatINR(product.originalPrice)}</p>
        </div>

        <div className="mt-4 flex gap-2">
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {quantity === 0 ? (
                <motion.button
                  key="add-btn"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  onClick={() => {
                    setIsAdding(true);
                    addToCart(product);
                    toast.success('Added to cart!', {
                      icon: '🛒',
                      style: {
                        borderRadius: '10px',
                        background: '#333',
                        color: '#fff',
                      },
                    });
                    setTimeout(() => {
                      setIsAdding(false);
                    }, 500);
                  }}
                  disabled={isAdding}
                  className={`flex w-full items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold text-white shadow-sm transition-all active:scale-95 ${isAdding ? 'bg-gray-400 cursor-not-allowed' : 'bg-accent-orange hover:brightness-110'
                    }`}
                >
                  <ShoppingCart className={`h-4 w-4 ${isAdding ? 'animate-bounce' : ''}`} />
                  {isAdding ? 'Adding...' : 'Add'}
                </motion.button>
              ) : (
                <motion.div
                  key="qty-controls"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex w-full items-center justify-between rounded-lg bg-bg-primary p-1 shadow-inner"
                >
                  <button
                    onClick={() => updateQuantity(product.id, 'dec')}
                    className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-text-primary shadow-sm transition-colors hover:bg-red-50 hover:text-red-500"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="font-bold text-text-primary">{quantity}</span>
                  <button
                    onClick={() => updateQuantity(product.id, 'inc')}
                    className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-text-primary shadow-sm transition-colors hover:bg-green-50 hover:text-green-500"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => {
              toggleWishlist(product);
              toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist');
            }}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white transition-all hover:bg-gray-50"
          >
            <Heart className={`h-4 w-4 transition-colors ${wishlisted ? 'fill-red-500 text-red-500' : 'text-text-muted'}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
