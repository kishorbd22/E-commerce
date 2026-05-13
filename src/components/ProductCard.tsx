import { useState, type MouseEvent, type SyntheticEvent } from 'react';
import { Heart, ShoppingCart, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

import type { Product } from '../data/products';
import { FALLBACK_IMAGE } from '../data/products';
import { formatINR } from '../utils';
import StarRating from './StarRating';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { cart, addToCart, updateQuantity } = useCartStore();
  const { wishlist, toggleWishlist } = useWishlistStore();
  
  const [isAdding, setIsAdding] = useState(false);

  const cartItem = cart.find((item) => item.product.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;
  const wishlisted = wishlist.some((item) => item.id === product.id);

  const handleAddToCart = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAdding) return;

    setIsAdding(true);
    addToCart(product);
    toast.success('Added to cart');
    
    setTimeout(() => {
      setIsAdding(false);
    }, 600);
  };

  const onImageError = (e: SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = FALLBACK_IMAGE;
  };

  return (
    <div className="group flex flex-col rounded-xl border border-border bg-bg-card p-3 shadow-card transition-all duration-300 hover:shadow-card-hover">
      {/* Image Section */}
      <Link 
        to={`/products/${product.id}`} 
        id={`product-link-${product.id}`}
        className="relative block aspect-square overflow-hidden rounded-lg bg-gray-50"
      >
        <img
          src={product.image}
          alt={product.name}
          onError={onImageError}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.badge && (
          <span className="absolute left-2 top-2 rounded-full bg-accent px-2 py-1 text-[10px] font-bold text-white shadow-sm">
            {product.badge}
          </span>
        )}
      </Link>

      {/* Content Section */}
      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">{product.brand}</p>
        <Link 
          to={`/products/${product.id}`} 
          className="mt-1 line-clamp-1 font-semibold text-text-primary transition-colors hover:text-accent"
        >
          {product.name}
        </Link>
        
        <div className="mt-1 flex items-center justify-between">
          <StarRating rating={product.rating} />
          <span className="text-[10px] text-text-muted">({product.reviewCount})</span>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-bold text-text-primary">{formatINR(product.price)}</span>
          <span className="text-xs text-text-muted line-through opacity-60">{formatINR(product.originalPrice)}</span>
        </div>

        {/* Action Buttons */}
        <div className="mt-auto pt-4 flex gap-2">
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {quantity === 0 ? (
                <motion.button
                  key="add-btn"
                  id={`add-to-cart-${product.id}`}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  onClick={handleAddToCart}
                  disabled={isAdding || !product.stock}
                  className={`flex w-full items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold text-white shadow-sm transition-all active:scale-95 ${
                    isAdding ? 'bg-gray-400 cursor-not-allowed' : 'bg-accent-orange hover:brightness-110 disabled:opacity-50'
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
                    id={`dec-qty-${product.id}`}
                    onClick={(e) => { e.preventDefault(); updateQuantity(product.id, 'dec'); }}
                    className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-text-primary shadow-sm transition-all hover:bg-red-50 hover:text-red-500 active:scale-90"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="text-sm font-bold text-text-primary">{quantity}</span>
                  <button
                    id={`inc-qty-${product.id}`}
                    onClick={(e) => { e.preventDefault(); updateQuantity(product.id, 'inc'); }}
                    className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-text-primary shadow-sm transition-all hover:bg-green-50 hover:text-green-500 active:scale-90"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            id={`toggle-wishlist-${product.id}`}
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product);
              toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist');
            }}
            className={`flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-white transition-all hover:bg-gray-50 active:scale-95 ${
              wishlisted ? 'border-red-100 bg-red-50' : ''
            }`}
          >
            <Heart className={`h-4 w-4 transition-colors ${wishlisted ? 'fill-red-500 text-red-500' : 'text-text-muted'}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
