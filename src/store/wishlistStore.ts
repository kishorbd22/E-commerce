import { create } from 'zustand';
import type { Product } from '../data/products';

interface WishlistStore {
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  moveToCartFromWishlist: (productId: string) => Product | null;
}

export const useWishlistStore = create<WishlistStore>((set, get) => ({
  wishlist: [],
  toggleWishlist: (product) =>
    set((state) => {
      const exists = state.wishlist.some((item) => item.id === product.id);
      return { wishlist: exists ? state.wishlist.filter((item) => item.id !== product.id) : [...state.wishlist, product] };
    }),
  removeFromWishlist: (productId) => set((state) => ({ wishlist: state.wishlist.filter((item) => item.id !== productId) })),
  moveToCartFromWishlist: (productId) => {
    const product = get().wishlist.find((item) => item.id === productId) ?? null;
    set((state) => ({ wishlist: state.wishlist.filter((item) => item.id !== productId) }));
    return product;
  },
}));
