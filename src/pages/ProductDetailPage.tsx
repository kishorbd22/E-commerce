import { useState, useEffect, type SyntheticEvent } from 'react';
import { ArrowLeft, Heart, ShoppingCart, Minus, Plus, AlertCircle, MessageSquarePlus, Clock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

import { products, FALLBACK_IMAGE } from '../data/products';
import StarRating from '../components/StarRating';
import ReviewCard from '../components/ReviewCard';
import RatingSummary from '../components/RatingSummary';
import { formatINR } from '../utils';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useRecentlyViewedStore } from '../store/recentlyViewedStore';
import ProductCard from '../components/ProductCard';
import {
  getReviewsByProductId,
  sortReviews,
  getRatingDistribution,
  getAverageRating,
  getReviewCount,
} from '../data/reviews';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find((item) => item.id === id);
  const { cart, addToCart, updateQuantity } = useCartStore();
  const { wishlist, toggleWishlist } = useWishlistStore();
  const addRecentlyViewed = useRecentlyViewedStore((s) => s.addRecentlyViewed);
  const [isAdding, setIsAdding] = useState(false);
  const [sortBy, setSortBy] = useState('recent');
  const [filterBy, setFilterBy] = useState('all');

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product);
    }
  }, [product, addRecentlyViewed]);

  if (!product) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-full bg-red-50 p-6 text-red-500 shadow-sm"
        >
          <AlertCircle className="h-16 w-16" />
        </motion.div>
        <h2 className="heading-font mt-6 text-3xl font-bold text-text-primary">Product Not Found</h2>
        <p className="mt-2 text-text-muted">The product you are looking for might have been removed or the link is incorrect.</p>
        <div className="mt-8 flex gap-4">
          <Link to="/" className="rounded-xl border-2 border-bg-dark px-6 py-3 font-bold text-bg-dark transition-all hover:bg-bg-dark hover:text-white">
            Back to Home
          </Link>
          <Link to="/products" className="rounded-xl bg-accent px-6 py-3 font-bold text-white shadow-lg shadow-accent/20 transition-all hover:brightness-110">
            View All Products
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (isAdding) return;
    setIsAdding(true);
    addToCart(product);
    toast.success('Added to cart');
    setTimeout(() => setIsAdding(false), 600);
  };

  const cartItem = cart.find((item) => item.product.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;
  const wishlisted = wishlist.some((item) => item.id === product.id);

  const handleImageError = (e: SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = FALLBACK_IMAGE;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-5">
      <div className="mb-6 flex items-center gap-4">
        <Link
          to="/"
          id="product-detail-back-home"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0f1f3d] transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
        <span className="text-gray-300">|</span>
        <Link
          to="/products"
          id="product-detail-back-products"
          className="text-sm font-medium text-accent hover:underline"
        >
          All Products
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl bg-white p-4 shadow-card border border-border">
            <motion.img
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              src={product.image}
              alt={product.name}
              onError={handleImageError}
              className="h-[420px] w-full rounded-xl object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <img
                key={i}
                src={product.image}
                alt=""
                onError={handleImageError}
                className="h-20 w-full cursor-pointer rounded-lg object-cover opacity-60 transition-all hover:opacity-100 hover:ring-2 hover:ring-accent border border-border"
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col rounded-2xl bg-white p-6 shadow-card border border-border">
          <div className="flex-1">
            <p className="text-sm font-semibold tracking-wide text-accent uppercase">{product.brand} • {product.category}</p>
            <h1 className="heading-font mt-1 text-3xl font-bold text-text-primary">{product.name}</h1>
            
            <div className="mt-4 flex items-center gap-4">
              <div className="flex items-center gap-1">
                <StarRating rating={product.rating} />
                <span className="text-sm font-medium text-text-muted">({product.reviewCount} reviews)</span>
              </div>
              <span className="h-4 w-px bg-gray-200"></span>
              <p className={`text-sm font-bold ${product.stock ? 'text-badge-green' : 'text-badge-red'}`}>
                {product.stock ? '✓ In Stock' : '✕ Out of Stock'}
              </p>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <p className="text-4xl font-bold text-text-primary">{formatINR(product.price)}</p>
              <p className="text-lg text-text-muted line-through">{formatINR(product.originalPrice)}</p>
              <span className="rounded-md bg-green-100 px-2.5 py-1 text-sm font-bold text-badge-green">
                {product.discount}% OFF
              </span>
            </div>

            <div className="mt-6 border-t border-border pt-6">
              <h3 className="font-bold text-text-primary">Description</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {product.description}
              </p>
            </div>

            <div className="mt-8 flex gap-4">
              <div className="flex-1">
                <AnimatePresence mode="wait">
                  {quantity === 0 ? (
                    <motion.button
                      key="add-btn"
                      id="detail-add-to-cart"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={handleAddToCart}
                      disabled={!product.stock || isAdding}
                      className={`flex w-full items-center justify-center gap-3 rounded-xl py-4 font-bold text-white shadow-lg transition-all active:scale-[0.98] disabled:opacity-50 ${
                        isAdding ? 'bg-gray-400' : 'bg-accent-orange hover:brightness-110'
                      }`}
                    >
                      <ShoppingCart className={`h-5 w-5 ${isAdding ? 'animate-bounce' : ''}`} /> 
                      {isAdding ? 'Adding...' : 'Add to Cart'}
                    </motion.button>
                  ) : (
                    <motion.div
                      key="qty-ctrl"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex h-[60px] w-full items-center justify-between rounded-xl bg-bg-primary px-4 shadow-inner"
                    >
                      <button
                        id="detail-dec-qty"
                        onClick={() => updateQuantity(product.id, 'dec')}
                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm transition-all hover:bg-red-50 hover:text-red-500"
                      >
                        <Minus className="h-5 w-5" />
                      </button>
                      <span className="text-xl font-bold">{quantity}</span>
                      <button
                        id="detail-inc-qty"
                        onClick={() => updateQuantity(product.id, 'inc')}
                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm transition-all hover:bg-green-50 hover:text-green-500"
                      >
                        <Plus className="h-5 w-5" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <button
                id="detail-toggle-wishlist"
                onClick={() => {
                  toggleWishlist(product);
                  toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist');
                }}
                className={`flex h-[60px] w-[60px] items-center justify-center rounded-xl border border-border bg-white transition-all hover:bg-gray-50 ${
                  wishlisted ? 'border-red-100 bg-red-50' : ''
                }`}
              >
                <Heart className={`h-6 w-6 transition-colors ${wishlisted ? 'fill-red-500 text-red-500' : 'text-text-muted'}`} />
              </button>
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-6">
            <h3 className="font-bold text-text-primary">Key Specifications</h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex flex-col rounded-lg bg-gray-50 p-3">
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">{key}</span>
                  <span className="mt-0.5 text-sm font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="mt-16">
        <div className="mb-8 flex items-center gap-3">
          <MessageSquarePlus className="h-6 w-6 text-accent" />
          <h3 className="heading-font text-2xl font-bold">Customer Reviews</h3>
        </div>

        {(() => {
          const allReviews = getReviewsByProductId(product.id);
          const avgRating = getAverageRating(product.id);
          const reviewCount = getReviewCount(product.id);
          const distribution = getRatingDistribution(product.id);

          const filtered = filterBy === 'all' ? allReviews : allReviews.filter((r) => r.rating === Number(filterBy));
          const sorted = sortReviews(filtered, sortBy);

          return (
            <div className="space-y-8">
              <RatingSummary reviews={allReviews} distribution={distribution} />

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-text-muted">Filter:</span>
                  {['all', '5', '4', '3', '2', '1'].map((option) => (
                    <button
                      key={option}
                      onClick={() => setFilterBy(option)}
                      className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                        filterBy === option
                          ? 'bg-accent text-white shadow-md shadow-accent/20'
                          : 'border border-border bg-white text-text-primary hover:bg-gray-50'
                      }`}
                    >
                      {option === 'all' ? 'All Reviews' : `${option} ★`}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-text-muted">Sort:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded-xl border border-border bg-white px-3 py-1.5 text-sm font-medium text-text-primary outline-none transition-all hover:border-accent focus:ring-2 focus:ring-accent/20"
                  >
                    <option value="recent">Most Recent</option>
                    <option value="highest">Highest Rating</option>
                    <option value="lowest">Lowest Rating</option>
                  </select>
                </div>
              </div>

              {sorted.length > 0 ? (
                <div className="grid gap-4">
                  {sorted.map((review, index) => (
                    <ReviewCard key={review.id} review={review} index={index} />
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center rounded-2xl border border-border bg-white py-16 text-center"
                >
                  <div className="rounded-full bg-gray-50 p-4">
                    <MessageSquarePlus className="h-10 w-10 text-text-muted" />
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-text-primary">No reviews yet</h4>
                  <p className="mt-2 max-w-md text-sm text-text-muted">
                    Be the first to review this product! Your feedback helps other customers make better decisions.
                  </p>
                </motion.div>
              )}

              <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-bold text-text-primary">
                      {avgRating > 0 ? `${avgRating} out of 5` : 'No ratings'} • {reviewCount} review{reviewCount !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StarRating rating={avgRating} />
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </section>

      <section className="mt-12">
        <h3 className="heading-font text-2xl font-bold">Similar Products</h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products
            .filter((p) => p.category === product.category && p.id !== product.id)
            .slice(0, 4)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="mb-6 flex items-center gap-3">
          <Clock className="h-6 w-6 text-accent" />
          <h3 className="heading-font text-2xl font-bold">Recently Viewed</h3>
        </div>
        <RecentlyViewed currentProductId={product.id} />
      </section>
    </div>
  );
}

function RecentlyViewed({ currentProductId }: { currentProductId: string }) {
  const recentlyViewed = useRecentlyViewedStore((s) => s.recentlyViewedProducts);

  const items = recentlyViewed.filter((p) => p.id !== currentProductId).slice(0, 6);

  if (!items.length) return null;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative">
      <div className="flex gap-4 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {items.map((p, idx) => (
          <motion.div key={p.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.05 }} className="min-w-[200px] sm:min-w-0">
            <ProductCard product={p} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
