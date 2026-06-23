import { useState, useMemo, type SyntheticEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  ShoppingCart,
  Trash2,
  ArrowLeft,
  ShoppingBag,
  ArrowUpDown,
  Search,
  TrendingDown,
  MoveRight,
  AlertTriangle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';
import { formatINR } from '../utils';
import { FALLBACK_IMAGE } from '../data/products';
import StarRating from '../components/StarRating';
import toast from 'react-hot-toast';

export default function WishlistPage() {
  const wishlist = useWishlistStore((s) => s.wishlist);
  const removeFromWishlist = useWishlistStore((s) => s.removeFromWishlist);
  const clearWishlist = useWishlistStore((s) => s.clearWishlist);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const addToCart = useCartStore((s) => s.addToCart);

  const [sortBy, setSortBy] = useState('recent');
  const [searchQuery, setSearchQuery] = useState('');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const summary = useMemo(() => {
    const totalItems = wishlist.length;
    const totalValue = wishlist.reduce((sum, p) => sum + p.price, 0);
    const avgRating = totalItems > 0 ? wishlist.reduce((sum, p) => sum + p.rating, 0) / totalItems : 0;
    const discountedCount = wishlist.filter((p) => p.discount > 0).length;
    return { totalItems, totalValue, avgRating, discountedCount };
  }, [wishlist]);

  const bestDealId = useMemo(() => {
    if (!wishlist.length) return null;
    return wishlist.reduce((best, p) => (p.discount > (best?.discount ?? -1) ? p : best), wishlist[0]).id;
  }, [wishlist]);

  const filteredAndSorted = useMemo(() => {
    let items = wishlist;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter((p) => p.name.toLowerCase().includes(q));
    }
    return items.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'discount':
          return b.discount - a.discount;
        case 'recent':
        default:
          return 0;
      }
    });
  }, [wishlist, sortBy, searchQuery]);

  const handleAddToCart = (product: typeof wishlist[0]) => {
    addToCart(product);
    toggleWishlist(product);
    toast.success('Moved to cart', { icon: '🛒' });
  };

  const handleMoveAllToCart = () => {
    wishlist.forEach((product) => addToCart(product));
    clearWishlist();
    toast.success(`Moved ${wishlist.length} items to cart`, { icon: '🚀' });
  };

  const handleClearWishlist = () => {
    clearWishlist();
    setShowClearConfirm(false);
    toast.success('Wishlist cleared');
  };

  const handleImageError = (e: SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = FALLBACK_IMAGE;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="heading-font text-4xl font-bold text-text-primary">My Wishlist</h1>
          <p className="mt-2 text-text-muted">
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved for later
          </p>
        </div>
        <Link to="/products" className="flex items-center gap-2 text-sm font-bold text-accent hover:underline">
          <ArrowLeft className="h-4 w-4" /> Continue Shopping
        </Link>
      </div>

      {wishlist.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-text-muted">Total Items</p>
            <p className="mt-2 text-3xl font-bold text-text-primary">{summary.totalItems}</p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-text-muted">Estimated Value</p>
            <p className="mt-2 text-3xl font-bold text-text-primary">{formatINR(summary.totalValue)}</p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-text-muted">Avg. Rating</p>
            <p className="mt-2 text-3xl font-bold text-text-primary">{summary.avgRating.toFixed(1)} ★</p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-text-muted">Deals Available</p>
            <p className="mt-2 text-3xl font-bold text-badge-green">{summary.discountedCount}</p>
          </div>
        </motion.div>
      )}

      {wishlist.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex flex-col gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-border bg-gray-50 px-4 py-2.5">
              <Search className="h-4 w-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search your wishlist..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm font-medium text-text-primary placeholder:text-text-muted outline-none"
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4 text-text-muted" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-xl border border-border bg-white px-3 py-2 text-sm font-medium text-text-primary outline-none transition-all hover:border-accent focus:ring-2 focus:ring-accent/20"
                >
                  <option value="recent">Recently Added</option>
                  <option value="price-asc">Price: Low → High</option>
                  <option value="price-desc">Price: High → Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="discount">Biggest Discount</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              onClick={handleMoveAllToCart}
              className="btn-accent flex w-full items-center justify-center gap-2 !py-2.5 text-sm font-bold sm:w-auto"
            >
              <MoveRight className="h-4 w-4" />
              Move All to Cart
            </button>
            <button
              onClick={() => setShowClearConfirm(true)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-bold text-red-600 transition-all hover:bg-red-50 sm:w-auto"
            >
              <Trash2 className="h-4 w-4" />
              Clear Wishlist
            </button>
          </div>
        </motion.div>
      )}

      <AnimatePresence mode="popLayout">
        {!wishlist.length ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-white py-24 text-center shadow-sm">
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-50 text-text-muted">
              <Heart className="h-12 w-12" />
            </div>
            <h2 className="heading-font text-2xl font-bold text-text-primary">Your wishlist is empty</h2>
            <p className="mt-2 max-w-md text-sm text-text-muted">
              Save items you love by clicking the heart icon. We'll keep them here for you.
            </p>
            <Link to="/products" className="btn-primary mt-8 flex items-center gap-2 !px-8">
              <ShoppingBag className="h-5 w-5" /> Continue Shopping
            </Link>
          </motion.div>
        ) : filteredAndSorted.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-white py-24 text-center shadow-sm">
            <Search className="mb-6 h-12 w-12 text-text-muted opacity-40" />
            <h2 className="heading-font text-2xl font-bold text-text-primary">No matches found</h2>
            <p className="mt-2 max-w-md text-sm text-text-muted">Try a different search term or sort option.</p>
          </motion.div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filteredAndSorted.map((product) => {
                const savings = product.originalPrice - product.price;
                const isBestDeal = product.id === bestDealId;
                return (
                  <motion.div layout key={product.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition-all hover:shadow-xl">
                    <div className="relative aspect-[4/5] overflow-hidden bg-gray-50">
                      <Link to={`/product/${product.id}`}>
                        <img src={product.image} alt={product.name} onError={handleImageError} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      </Link>
                      {isBestDeal && (
                        <span className="absolute left-3 top-3 rounded-full bg-badge-green px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
                          Best Deal
                        </span>
                      )}
                      <button
                        onClick={() => {
                          removeFromWishlist(product.id);
                          toast.error('Removed from wishlist');
                        }}
                        className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-red-500 shadow-lg backdrop-blur-md transition-all hover:bg-red-500 hover:text-white"
                        title="Remove from wishlist"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{product.brand}</p>
                        <Link to={`/product/${product.id}`} className="mt-1 line-clamp-2 min-h-[3rem] font-heading font-semibold text-text-primary hover:text-accent transition-colors">
                          {product.name}
                        </Link>
                        <div className="mt-2 flex items-center gap-2">
                          <StarRating rating={product.rating} />
                          <span className="text-[10px] font-medium text-text-muted">{product.reviewCount} reviews</span>
                        </div>

                        <div className="mt-4">
                          <div className="flex items-baseline gap-2">
                            <p className="text-xl font-bold text-text-primary">{formatINR(product.price)}</p>
                            {product.discount > 0 && <p className="text-sm text-text-muted line-through">{formatINR(product.originalPrice)}</p>}
                          </div>
                          {product.discount > 0 && (
                            <div className="mt-1 flex items-center gap-2">
                              <span className="inline-flex items-center gap-1 rounded-md bg-green-100 px-2 py-0.5 text-xs font-bold text-badge-green">
                                <TrendingDown className="h-3 w-3" />
                                {product.discount}% OFF
                              </span>
                              <span className="text-xs font-medium text-text-muted">You save {formatINR(savings)}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={!product.stock}
                        className="btn-accent mt-6 flex w-full items-center justify-center gap-2 !py-3 text-sm font-bold disabled:opacity-50"
                      >
                        <ShoppingCart className="h-4 w-4" />
                        {product.stock ? 'Move to Cart' : 'Out of Stock'}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </AnimatePresence>

      {showClearConfirm && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-red-50 p-3 text-red-500">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-text-primary">Clear wishlist?</h3>
            </div>
            <p className="mt-3 text-sm text-text-muted">
              This will remove all {wishlist.length} items from your wishlist. This action cannot be undone.
            </p>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setShowClearConfirm(false)} className="flex-1 rounded-xl border border-border py-3 text-sm font-bold text-text-primary transition-all hover:bg-gray-50">
                Cancel
              </button>
              <button onClick={handleClearWishlist} className="flex-1 rounded-xl bg-red-500 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-red-600">
                Clear All
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}