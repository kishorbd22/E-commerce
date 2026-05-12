import { create } from 'zustand';
import type { CartItem } from './cartStore';

export interface Order {
  id: string;
  date: string;
  expectedDelivery: string;
  items: CartItem[];
  total: number;
}

interface OrderStore {
  orders: Order[];
  placeOrder: (items: CartItem[], total: number) => Order;
}

const makeOrderId = () => `ELM-2024-${Math.floor(10000 + Math.random() * 90000)}`;

export const useOrderStore = create<OrderStore>((set) => ({
  orders: [],
  placeOrder: (items, total) => {
    const today = new Date();
    const delivery = new Date(today);
    delivery.setDate(today.getDate() + 3);
    const order: Order = {
      id: makeOrderId(),
      date: today.toLocaleDateString('en-IN'),
      expectedDelivery: delivery.toLocaleDateString('en-IN'),
      items,
      total,
    };
    set((state) => ({ orders: [order, ...state.orders] }));
    return order;
  },
}));
