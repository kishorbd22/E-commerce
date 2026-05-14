import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const banners = [
  {
    title: 'Latest iPhones - Up to 20% Off',
    subtitle: 'Flagship deals for a limited time',
    bg: 'bg-bg-dark',
    cta: 'Shop iPhones',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
  },
  {
    title: 'Laptop Mega Sale - Rs.10,000 Cashback',
    subtitle: 'Upgrade your work setup today',
    bg: 'bg-gradient-to-r from-gray-700 to-gray-500',
    cta: 'Explore Laptops',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
  },
  {
    title: 'Premium Audio - Sony & Bose Deals',
    subtitle: 'Immersive sound at special prices',
    bg: 'bg-teal-900',
    cta: 'Grab Audio Deals',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    title: 'Smart Watches - New Arrivals 2024',
    subtitle: 'Track fitness and stay connected',
    bg: 'bg-gray-800',
    cta: 'Shop Watches',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % banners.length), 3500);
    return () => clearInterval(timer);
  }, []);
  const banner = banners[current];

  return (
    <motion.div
      key={current}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`${banner.bg} relative mt-8 overflow-hidden rounded-[2rem] p-8 md:p-12 text-white shadow-2xl`}
    >
      <div className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
        <div className="relative z-10 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="heading-font text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
              {banner.title}
            </h2>
            <p className="mt-4 text-lg md:text-xl text-white/80 max-w-lg">
              {banner.subtitle}
            </p>
          </motion.div>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-full bg-white px-8 py-4 text-bg-dark font-bold text-lg hover:bg-accent hover:text-white transition-all shadow-lg active:scale-95"
          >
            {banner.cta}
          </motion.button>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <img
            src={banner.image}
            alt={banner.title}
            className="mx-auto h-64 w-64 md:h-96 md:w-96 rounded-3xl object-cover shadow-2xl ring-8 ring-white/10"
          />
          <div className="absolute -z-10 -right-10 -top-10 w-48 h-48 bg-accent/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -z-10 -left-10 -bottom-10 w-48 h-48 bg-accent-orange/20 rounded-full blur-3xl animate-pulse delay-700"></div>
        </motion.div>
      </div>
    </motion.div>
  );
}
