import React from 'react';
import { Minus, Plus, Trash2, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import type { CartItem as CartItemType } from '../store/cartStore';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { formatINR } from '../utils';
import { FALLBACK_IMAGE } from '../data/products';
import toast from 'react-hot-toast';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCartStore();
  const { toggleWishlist } = useWishlistStore();

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = FALLBACK_IMAGE;
  };

  const handleMoveToWishlist = () => {
    toggleWishlist(item.product);
    removeFromCart(item.product.id);
    toast.success('Moved to wishlist');
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col gap-4 border-b border-border py-6 sm:flex-row sm:items-center"
    >
      <Link to={`/products/${item.product.id}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-50 border border-border">
        <img
          src={item.product.image}
          alt={item.product.name}
          onError={handleImageError}
          className="h-full w-full object-cover transition-transform hover:scale-110"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex justify-between gap-2">
          <div>
            <Link to={`/products/${item.product.id}`} className="font-bold text-text-primary hover:text-accent transition-colors">
              {item.product.name}
            </Link>
            <p className="mt-0.5 text-xs text-text-muted">
              {item.product.brand} • {item.product.specs.processor || item.product.category}
            </p>
          </div>
          <div className="text-right">
            <p className="font-bold text-text-primary">{formatINR(item.product.price * item.quantity)}</p>
            {item.quantity > 1 && (
              <p className="text-[10px] text-text-muted">{formatINR(item.product.price)} each</p>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1 rounded-xl bg-bg-primary p-1 shadow-inner">
            <button
              onClick={() => updateQuantity(item.product.id, 'dec')}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-text-primary shadow-sm transition-all hover:bg-red-50 hover:text-red-500"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.product.id, 'inc')}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-text-primary shadow-sm transition-all hover:bg-green-50 hover:text-green-500"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleMoveToWishlist}
              className="flex items-center gap-1.5 text-xs font-bold text-text-muted transition-colors hover:text-accent"
            >
              <Heart className="h-4 w-4" />
              <span className="hidden sm:inline">Move to Wishlist</span>
            </button>
            <span className="h-4 w-px bg-gray-200"></span>
            <button
              onClick={() => {
                removeFromCart(item.product.id);
                toast.success('Removed from cart');
              }}
              className="flex items-center gap-1.5 text-xs font-bold text-red-500 transition-colors hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
              <span className="hidden sm:inline">Remove</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
