import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../data/products';

interface RecentlyViewedStore {
  recentlyViewedProducts: Product[];
  addRecentlyViewed: (product: Product) => void;
  clearRecentlyViewed: () => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedStore>()(
  persist(
    (set) => ({
      recentlyViewedProducts: [],

      addRecentlyViewed: (product) =>
        set((state) => {
          const filtered = state.recentlyViewedProducts.filter((item) => item.id !== product.id);
          const updated = [product, ...filtered].slice(0, 10);
          return { recentlyViewedProducts: updated };
        }),

      clearRecentlyViewed: () => set({ recentlyViewedProducts: [] }),
    }),
    {
      name: 'electromart-recently-viewed',
    }
  )
);