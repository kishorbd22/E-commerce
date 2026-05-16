import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingCart, Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';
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
  const addToCart = useCartStore((s) => s.addToCart);

  const handleAddToCart = (product: any) => {
    addToCart(product);
    toast.success('Added to cart!', {
      icon: '🛒',
      style: {
        borderRadius: '12px',
        background: '#0f172a',
        color: '#fff',
      },
    });
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = FALLBACK_IMAGE;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-12 flex items-center justify-between">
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

      <AnimatePresence mode="popLayout">
        {!wishlist.length ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-white py-24 text-center shadow-sm"
          >
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-50 text-text-muted opacity-20">
              <Heart className="h-12 w-12" />
            </div>
            <h2 id="a6dmt7" className="heading-font text-2xl font-bold text-text-primary">Your wishlist is empty</h2>
            <p className="mt-2 max-w-xs text-text-muted">
              Looks like you haven't added anything to your wishlist yet.
            </p>
            <Link to="/products" className="btn-primary mt-8 flex items-center gap-2 !px-8">
              <ShoppingBag className="h-5 w-5" /> Explore Products
            </Link>
          </motion.div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wishlist.map((product) => (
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
                    <p className="mt-4 text-xl font-bold text-text-primary">{formatINR(product.price)}</p>
                  </div>

                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={!product.stock}
                    className="btn-accent mt-6 flex w-full items-center justify-center gap-2 !py-3 text-sm font-bold disabled:opacity-50"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    {product.stock ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
