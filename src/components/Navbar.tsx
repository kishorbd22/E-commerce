import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, ShoppingCart, User, X, Home, LayoutGrid, LogOut, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import type { Product } from '../data/products';
import SearchBar from './SearchBar';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useRecentlyViewedStore } from '../store/recentlyViewedStore';
import { useAuthStore } from '../store/authStore';

interface NavbarProps {
  products: Product[];
}

const PRIMARY_NAV = [
  { label: 'Home', to: '/', icon: <Home className="h-4 w-4" />, exact: true },
  { label: 'Products', to: '/products', icon: <LayoutGrid className="h-4 w-4" />, exact: false },
  { label: 'Cart', to: '/cart', icon: <ShoppingCart className="h-4 w-4" />, exact: false },
];

const CATEGORY_LINKS = [
  { label: 'Mobiles', to: '/products?category=Mobiles' },
  { label: 'Laptops', to: '/products?category=Laptops' },
  { label: 'Headphones', to: '/products?category=Headphones' },
  { label: 'Smart Watches', to: '/products?category=Smart%20Watches' },
  { label: 'Accessories', to: '/products?category=Accessories' },
  { label: 'Deals', to: '/deals' },
];

export default function Navbar({ products }: NavbarProps) {
  const cartCount = useCartStore((s) => s.cart.length);
  const wishlistCount = useWishlistStore((s) => s.wishlist.length);
  const recentlyViewedCount = useRecentlyViewedStore((s) => s.recentlyViewedProducts.length);
  const { user, logout } = useAuthStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu + profile dropdown on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
    setProfileOpen(false);
  }, [location.pathname, location.search]);

  // Close menus on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setProfileOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);



  return (
    <header className="sticky top-0 z-50 glass shadow-sm">
      {/* ── Top Bar ── */}
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        {/* Hamburger (mobile) */}
        <button
          id="navbar-hamburger"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-xl p-2 transition-all hover:bg-gray-100 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5 text-text-primary" /> : <Menu className="h-5 w-5 text-text-primary" />}
        </button>

        {/* Brand */}
        <Link to="/" id="navbar-brand" className="heading-font flex-shrink-0 text-2xl font-bold tracking-tight gradient-text">
          ⚡ ElectroMart
        </Link>

        {/* Desktop primary nav */}
        <nav className="ml-8 hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {PRIMARY_NAV.map(({ label, to, icon, exact }) => (
            <NavLink
              key={to}
              to={to}
              end={exact}
              id={`nav-link-${label.toLowerCase()}`}
              className={({ isActive }) =>
                `group relative flex items-center gap-2 py-2 text-sm font-semibold transition-all ${
                  isActive ? 'text-accent' : 'text-text-muted hover:text-text-primary'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {icon}
                  {label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute -bottom-[13px] left-0 right-0 h-[3px] rounded-t-full bg-accent"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Search */}
        <div className="flex-1 max-w-2xl mx-auto">
          <SearchBar products={products} />
        </div>

        {/* Icon actions */}
        <div className="flex flex-shrink-0 items-center gap-4">
          <Link
            to="/recently-viewed"
            id="navbar-recently-viewed"
            className="relative p-2 text-text-muted hover:text-accent transition-all hover:scale-110"
          >
            <Clock className="h-5.5 w-5.5" />
            {recentlyViewedCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white ring-2 ring-white">
                {recentlyViewedCount}
              </span>
            )}
          </Link>

          <Link
            to="/wishlist"
            id="navbar-wishlist"
            className="relative p-2 text-text-muted hover:text-accent transition-all hover:scale-110"
          >
            <Heart className={`h-5.5 w-5.5 ${wishlistCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
            {wishlistCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            id="navbar-cart"
            className="relative p-2 text-text-muted hover:text-accent transition-all hover:scale-110"
          >
            <ShoppingCart className="h-5.5 w-5.5" />
            {cartCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-accent-orange text-[10px] font-bold text-white ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User profile / Auth */}
          <div className="relative">
            {user ? (
              <>
                <button
                  id="navbar-user"
                  onClick={() => setProfileOpen((p) => !p)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white font-bold text-sm transition-all hover:shadow-lg hover:shadow-accent/30 hover:scale-105"
                  title={user.displayName ?? user.email ?? 'Profile'}
                >
                  {user.displayName ? user.displayName[0].toUpperCase() : '?'}
                </button>
                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-12 z-50 w-64 rounded-2xl border border-border bg-white p-4 shadow-xl"
                    >
                      <div className="mb-4 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent font-bold">
                          {user.displayName ? user.displayName[0].toUpperCase() : '?'}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-text-primary">{user.displayName ?? 'User'}</p>
                          <p className="truncate text-xs text-text-muted">{user.email}</p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <Link
                          to="/orders"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-text-muted transition-all hover:bg-gray-50 hover:text-text-primary"
                        >
                          <ShoppingCart className="h-4 w-4" /> My Orders
                        </Link>
                        <Link
                          to="/wishlist"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-text-muted transition-all hover:bg-gray-50 hover:text-text-primary"
                        >
                          <Heart className="h-4 w-4" /> Wishlist
                        </Link>
                      </div>
                      <div className="mt-3 border-t border-border pt-3">
                        <button
                          onClick={async () => { setProfileOpen(false); await logout(); }}
                          className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-500 transition-all hover:bg-red-50"
                        >
                          <LogOut className="h-4 w-4" /> Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : (
              <Link
                to="/login"
                id="navbar-user"
                className="hidden sm:flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-bold text-white transition-all hover:shadow-lg hover:shadow-accent/30 hover:-translate-y-0.5"
              >
                <User className="h-4 w-4" />
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* ── Category sub-bar (desktop) ── */}
      <div className="hidden border-t border-border md:block bg-gray-50/50">
        <div className="mx-auto flex max-w-7xl gap-8 overflow-x-auto px-4 py-2.5 no-scrollbar">
          {CATEGORY_LINKS.map(({ label, to }) => {
            const currentCategory = new URLSearchParams(location.search).get('category');
            const linkCategory = new URLSearchParams(to.split('?')[1] ?? '').get('category');
            const isCategoryActive = location.pathname === '/products' && linkCategory != null && currentCategory === linkCategory;
            const isDealsActive = to === '/deals' && location.pathname === '/deals';
            return (
              <Link
                key={label}
                to={to}
                id={`nav-category-${label.toLowerCase().replace(/\s+/g, '-')}`}
                className={`whitespace-nowrap text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  isCategoryActive || isDealsActive
                    ? 'text-accent border-b-2 border-accent pb-0.5'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-border bg-white/95 backdrop-blur-xl md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-2 px-4 py-6">
              {/* Primary nav links */}
              {PRIMARY_NAV.map(({ label, to, icon, exact }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={exact}
                  id={`mobile-nav-${label.toLowerCase()}`}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-all ${
                      isActive
                        ? 'bg-accent/10 text-accent'
                        : 'text-text-muted hover:bg-gray-50 hover:text-text-primary'
                    }`
                  }
                >
                  {icon}
                  {label}
                </NavLink>
              ))}

              <div className="my-2 border-t border-border/50" />

              {/* Category links */}
              <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-text-muted opacity-50">Categories</p>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORY_LINKS.map(({ label, to }) => {
                  const currentCategory = new URLSearchParams(location.search).get('category');
                  const linkCategory = new URLSearchParams(to.split('?')[1] ?? '').get('category');
                  const isCategoryActive = location.pathname === '/products' && linkCategory != null && currentCategory === linkCategory;
                  const isDealsActive = to === '/deals' && location.pathname === '/deals';
                  return (
                    <Link
                      key={label}
                      to={to}
                      id={`mobile-category-${label.toLowerCase().replace(/\s+/g, '-')}`}
                      className={`rounded-xl px-4 py-3 text-xs font-bold transition-all ${
                        isCategoryActive || isDealsActive
                          ? 'bg-accent text-white shadow-lg shadow-accent/20'
                          : 'bg-gray-50 text-text-muted hover:bg-gray-100 hover:text-text-primary'
                      }`}
                    >
                      {label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
