import { create } from "zustand";
import { addToCart as apiAddToCart, fetchCart, removeCartItem as apiRemove, updateCartItem as apiUpdate, type CartItem } from "../api/cart";

type CartState = {
  items: CartItem[];
  isLoading: boolean;
  fetchMyCart: () => Promise<void>;
  addItem: (productId: number, size: string) => Promise<void>;
  removeItem: (itemId: number) => Promise<void>;
  updateQuantity: (itemId: number, quantity: number) => Promise<void>;
  clearLocalCart: () => void;
};

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  isLoading: false,

  fetchMyCart: async () => {
    set({ isLoading: true });
    try {
      const items = await fetchCart();
      set({ items, isLoading: false });
    } catch (error) {
      console.error("Ошибка загрузки корзины:", error);
      set({ isLoading: false });
    }
  },

  addItem: async (productId, size) => {
    try {
      await apiAddToCart(productId, size);
      
      const updatedItems = await fetchCart();
      set({ items: updatedItems });
      
    } catch (error) {
      console.error("Ошибка добавления в корзину:", error);
      try {
        const updatedItems = await fetchCart();
        set({ items: updatedItems });
      } catch (e) {
        console.error("Не удалось синхронизировать корзину:", e);
      }
    }
  },

  removeItem: async (itemId) => {
    try {
      await apiRemove(itemId);
      const updatedItems = await fetchCart();
      set({ items: updatedItems });
    } catch (error) {
      console.error("Ошибка удаления из корзины:", error);
    }
  },

  updateQuantity: async (itemId, quantity) => {
    try {
      await apiUpdate(itemId, quantity);
      const updatedItems = await fetchCart();
      set({ items: updatedItems });
    } catch (error) {
      console.error("Ошибка обновления количества:", error);
    }
  },

  clearLocalCart: () => set({ items: [] }),
}));