import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { products } from './data/products';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import DealsPage from './pages/DealsPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import OrdersPage from './pages/OrdersPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProductListingPage from './pages/ProductListingPage';
import SearchResultsPage from './pages/SearchResultsPage';
import SignupPage from './pages/SignupPage';
import WishlistPage from './pages/WishlistPage';
import RecentlyViewedPage from './pages/RecentlyViewedPage';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store/authStore';
import LoadingSpinner from './components/LoadingSpinner';

function ScrollToTop() {
  const location = useLocation();
  useEffect(() => window.scrollTo({ top: 0, behavior: 'smooth' }), [location.pathname]);
  return null;
}

function AppContent() {
  const location = useLocation();
  const initialized = useAuthStore((s) => s.initialized);

  // Show a full-page loader until Firebase determines auth state
  if (!initialized) {
    return (
      <div className="min-h-screen bg-bg-primary text-text-primary">
        <LoadingSpinner fullPage />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <ScrollToTop />
      <Toaster position="bottom-right" reverseOrder={false} />
      <Navbar products={products} />
      <AnimatePresence mode="wait">
        <motion.main key={location.pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductListingPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/search" element={<SearchResultsPage />} />
            <Route path="/deals" element={<DealsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            {/* Protected routes — require login */}
            <Route path="/cart" element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
            <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
            <Route path="/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
            <Route path="/recently-viewed" element={<RecentlyViewedPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />

            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

import { BrowserRouter } from 'react-router-dom';

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
