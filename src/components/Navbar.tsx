import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, ShoppingCart, User, X, Home, LayoutGrid } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import type { Product } from '../data/products';
import SearchBar from './SearchBar';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';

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
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [location.pathname]);

  // Close mobile menu on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const activeLinkClass = 'text-white font-semibold border-b-2 border-accent';
  const inactiveLinkClass = 'text-gray-300 hover:text-white transition-colors duration-200';

  const navLinkStyle = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-1.5 py-1 text-sm ${isActive ? activeLinkClass : inactiveLinkClass}`;

  return (
    <header className="sticky top-0 z-50 bg-[#0f1f3d] text-white shadow-lg">
      {/* ── Top Bar ── */}
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        {/* Hamburger (mobile) */}
        <button
          id="navbar-hamburger"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded p-1 transition-colors hover:bg-white/10 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Brand */}
        <Link to="/" id="navbar-brand" className="heading-font flex-shrink-0 text-xl font-bold tracking-tight">
          ⚡ ElectroMart
        </Link>

        {/* Desktop primary nav */}
        <nav className="ml-6 hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {PRIMARY_NAV.map(({ label, to, icon, exact }) => (
            <NavLink
              key={to}
              to={to}
              end={exact}
              id={`nav-link-${label.toLowerCase()}`}
              className={navLinkStyle}
            >
              {icon}
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Search */}
        <div className="flex-1">
          <SearchBar products={products} />
        </div>

        {/* Icon actions */}
        <div className="ml-2 flex flex-shrink-0 items-center gap-3">
          <Link
            to="/wishlist"
            id="navbar-wishlist"
            aria-label="Wishlist"
            className="relative text-gray-300 hover:text-white transition-colors"
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[9px] font-bold">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            id="navbar-cart"
            aria-label="Cart"
            className="relative text-gray-300 hover:text-white transition-colors"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-accent-orange text-[9px] font-bold">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            id="navbar-user"
            aria-label="User profile"
            className="text-gray-300 hover:text-white transition-colors"
          >
            <User className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* ── Category sub-bar (desktop) ── */}
      <div className="hidden border-t border-white/10 md:block">
        <div className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-4 py-2 text-xs">
          {CATEGORY_LINKS.map(({ label, to }) => {
            const isCategoryActive = location.pathname + location.search === to;
            return (
              <Link
                key={label}
                to={to}
                id={`nav-category-${label.toLowerCase()}`}
                className={`whitespace-nowrap transition-colors duration-200 ${
                  isCategoryActive ? 'font-semibold text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* ── Mobile slide-down menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-white/10 bg-[#152344] md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {/* Primary nav links */}
              {PRIMARY_NAV.map(({ label, to, icon, exact }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={exact}
                  id={`mobile-nav-${label.toLowerCase()}`}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-accent text-white'
                        : 'text-gray-300 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  {icon}
                  {label}
                </NavLink>
              ))}

              <div className="my-1 border-t border-white/10" />

              {/* Category links */}
              {CATEGORY_LINKS.map(({ label, to }) => {
                const isCategoryActive = location.pathname + location.search === to;
                return (
                  <Link
                    key={label}
                    to={to}
                    id={`mobile-category-${label.toLowerCase()}`}
                    className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                      isCategoryActive
                        ? 'font-semibold text-white bg-white/10'
                        : 'text-gray-400 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
