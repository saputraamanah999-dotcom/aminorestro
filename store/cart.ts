"use client";

import { create } from "zustand";
import type { CartLine, MenuItem } from "@/types/database";

interface CartState {
  items: CartLine[];
  addItem: (item: MenuItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clear: () => void;
  total: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (item) => set((state) => {
    const existing = state.items.find((line) => line.id === item.id);
    if (existing) {
      return { items: state.items.map((line) => line.id === item.id ? { ...line, quantity: line.quantity + 1 } : line) };
    }
    return { items: [...state.items, { id: item.id, name: item.name, price: item.price, image_url: item.image_url, quantity: 1 }] };
  }),
  removeItem: (id) => set((state) => ({ items: state.items.filter((line) => line.id !== id) })),
  updateQuantity: (id, quantity) => set((state) => ({
    items: state.items.map((line) => line.id === id ? { ...line, quantity: Math.max(1, quantity) } : line)
  })),
  clear: () => set({ items: [] }),
  total: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}));
