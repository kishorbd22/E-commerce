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
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${banner.bg} relative mt-5 overflow-hidden rounded-2xl p-6 text-white shadow-card`}
    >
      <div className="grid items-center gap-4 md:grid-cols-[1fr_280px]">
        <div>
          <h2 className="heading-font text-2xl">{banner.title}</h2>
          <p className="mt-2 text-sm text-gray-200">{banner.subtitle}</p>
          <button className="mt-4 rounded-full bg-accent px-5 py-2 text-sm font-semibold">{banner.cta}</button>
        </div>
        <motion.img
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          src={banner.image}
          alt={banner.title}
          className="mx-auto h-40 w-40 rounded-xl object-cover md:h-44 md:w-full"
        />
      </div>
    </motion.div>
  );
}
