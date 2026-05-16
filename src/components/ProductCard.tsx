import { Heart, ShoppingCart, Minus, Plus, Eye } from 'lucide-react';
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
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -8 }}
      className="group card-hover rounded-2xl border border-border bg-bg-card p-4 flex flex-col h-full"
    >
      {/* Image Area */}
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-50">
        <Link to={`/products/${product.id}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.name}
            onError={handleImageError}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute left-2 top-2 flex flex-col gap-1.5">
          {product.badge && (
            <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold text-white shadow-lg backdrop-blur-md">
              {product.badge}
            </span>
          )}
          {product.discount > 0 && (
            <span className="rounded-full bg-badge-red px-2.5 py-1 text-[10px] font-bold text-white shadow-lg">
              {product.discount}% OFF
            </span>
          )}
        </div>

        {/* Quick Actions (Floating) */}
        <div className="absolute right-2 top-2 flex flex-col gap-2 translate-x-4 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 z-10">
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product);
              toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist');
            }}
            className={`flex h-9 w-9 items-center justify-center rounded-full glass shadow-lg transition-all hover:scale-110 ${
              wishlisted ? 'text-red-500' : 'text-text-muted hover:text-accent'
            }`}
          >
            <Heart className={`h-4.5 w-4.5 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
          <Link
            to={`/products/${product.id}`}
            className="flex h-9 w-9 items-center justify-center rounded-full glass text-text-muted shadow-lg transition-all hover:scale-110 hover:text-accent"
          >
            <Eye className="h-4.5 w-4.5" />
          </Link>
        </div>
      </div>

      {/* Content Area */}
      <div className="mt-4 flex-1 flex flex-col">
        <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{product.brand}</p>
        <Link 
          to={`/products/${product.id}`} 
          className="mt-1 line-clamp-2 min-h-[2.5rem] font-heading font-semibold text-text-primary transition-colors hover:text-accent"
        >
          {product.name}
        </Link>
        
        <div className="mt-2 flex items-center gap-2">
          <StarRating rating={product.rating} />
          <span className="text-[10px] font-medium text-text-muted">{product.reviewCount} reviews</span>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-lg font-bold text-text-primary">{formatINR(product.price)}</span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-text-muted line-through opacity-60">{formatINR(product.originalPrice)}</span>
              )}
            </div>
            
            {!product.stock && (
              <span className="text-[10px] font-bold text-badge-red uppercase tracking-tighter">Out of Stock</span>
            )}
          </div>

          <div className="mt-4">
            <AnimatePresence mode="wait">
              {quantity === 0 ? (
                <motion.button
                  key="add-btn"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsAdding(true);
                    addToCart(product);
                    toast.success('Added to cart!', {
                      icon: '🛒',
                      style: {
                        borderRadius: '12px',
                        background: '#0f172a',
                        color: '#fff',
                        fontSize: '14px',
                        fontWeight: '600'
                      },
                    });
                    setTimeout(() => setIsAdding(false), 500);
                  }}
                  disabled={isAdding || !product.stock}
                  className={`btn-accent w-full flex items-center justify-center gap-2 text-sm !py-2.5 ${
                    (!product.stock || isAdding) ? 'grayscale opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <ShoppingCart className={`h-4 w-4 ${isAdding ? 'animate-bounce' : ''}`} />
                  {isAdding ? 'Adding...' : 'Add to Cart'}
                </motion.button>
              ) : (
                <motion.div
                  key="qty-controls"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex w-full items-center justify-between rounded-xl bg-gray-100 p-1.5"
                >
                  <button
                    onClick={() => updateQuantity(product.id, 'dec')}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-text-primary shadow-sm transition-all hover:bg-red-50 hover:text-red-500 active:scale-90"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-sm font-bold text-text-primary">{quantity}</span>
                  <button
                    onClick={() => updateQuantity(product.id, 'inc')}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-text-primary shadow-sm transition-all hover:bg-green-50 hover:text-green-500 active:scale-90"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
