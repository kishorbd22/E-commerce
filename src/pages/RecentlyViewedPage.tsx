import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ShoppingBag, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRecentlyViewedStore } from '../store/recentlyViewedStore';
import { FALLBACK_IMAGE } from '../data/products';
import { formatINR } from '../utils';
import StarRating from '../components/StarRating';
import type { SyntheticEvent } from 'react';

export default function RecentlyViewedPage() {
  const recentlyViewed = useRecentlyViewedStore((s) => s.recentlyViewedProducts);
  const clearRecentlyViewed = useRecentlyViewedStore((s) => s.clearRecentlyViewed);

  const handleImageError = (e: SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = FALLBACK_IMAGE;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-12 flex items-center justify-between">
        <div>
          <h1 className="heading-font text-4xl font-bold text-text-primary">Recently Viewed</h1>
          <p className="mt-2 text-text-muted">
            {recentlyViewed.length} {recentlyViewed.length === 1 ? 'product' : 'products'} you have explored
          </p>
        </div>
        {recentlyViewed.length > 0 && (
          <button
            onClick={clearRecentlyViewed}
            className="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-bold text-red-600 transition-all hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" />
            Clear History
          </button>
        )}
      </div>

      <AnimatePresence mode="popLayout">
        {recentlyViewed.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-white py-24 text-center shadow-sm"
          >
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-50 text-text-muted">
              <Clock className="h-12 w-12" />
            </div>
            <h2 className="heading-font text-2xl font-bold text-text-primary">No browsing history yet</h2>
            <p className="mt-2 max-w-md text-sm text-text-muted">
              Start exploring products and they will appear here for easy access.
            </p>
            <Link to="/products" className="btn-primary mt-8 flex items-center gap-2 !px-8">
              <ShoppingBag className="h-5 w-5" /> Continue Shopping
            </Link>
          </motion.div>
        ) : (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {recentlyViewed.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition-all hover:shadow-xl"
                >
                  {/* Product Image */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-gray-50">
                    <Link to={`/product/${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        onError={handleImageError}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </Link>
                  </div>

                  {/* Product Details */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{product.brand}</p>
                      <Link
                        to={`/product/${product.id}`}
                        className="mt-1 line-clamp-2 min-h-[3rem] font-heading font-semibold text-text-primary hover:text-accent transition-colors"
                      >
                        {product.name}
                      </Link>
                      <div className="mt-2 flex items-center gap-2">
                        <StarRating rating={product.rating} />
                        <span className="text-[10px] font-medium text-text-muted">{product.reviewCount} reviews</span>
                      </div>

                      <div className="mt-4">
                        <div className="flex items-baseline gap-2">
                          <p className="text-xl font-bold text-text-primary">{formatINR(product.price)}</p>
                          {product.discount > 0 && (
                            <p className="text-sm text-text-muted line-through">{formatINR(product.originalPrice)}</p>
                          )}
                        </div>
                        {product.discount > 0 && (
                          <span className="mt-1 inline-flex items-center rounded-md bg-green-100 px-2 py-0.5 text-xs font-bold text-badge-green">
                            {product.discount}% OFF
                          </span>
                        )}
                      </div>
                    </div>

                    <Link
                      to={`/product/${product.id}`}
                      className="btn-accent mt-6 flex w-full items-center justify-center gap-2 !py-3 text-sm font-bold"
                    >
                      View Details
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}