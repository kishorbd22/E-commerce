import { create } from 'zustand';
import type { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartStore {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, action: 'inc' | 'dec') => void;
  moveToWishlistFromCart: (productId: string) => Product | null;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>((set, get) => ({
  cart: [],
  addToCart: (product) =>
    set((state) => {
      const existing = state.cart.find((item) => item.product.id === product.id);
      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }
      return { cart: [...state.cart, { product, quantity: 1 }] };
    }),
  removeFromCart: (productId) => set((state) => ({ cart: state.cart.filter((item) => item.product.id !== productId) })),
  updateQuantity: (productId, action) =>
    set((state) => ({
      cart: state.cart
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: action === 'inc' ? item.quantity + 1 : Math.max(1, item.quantity - 1) }
            : item
        )
        .filter((item) => item.quantity > 0),
    })),
  moveToWishlistFromCart: (productId) => {
    const item = get().cart.find((entry) => entry.product.id === productId);
    set((state) => ({ cart: state.cart.filter((entry) => entry.product.id !== productId) }));
    return item?.product ?? null;
  },
  clearCart: () => set({ cart: [] }),
}));
