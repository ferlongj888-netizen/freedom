import { create } from "zustand";
import { fetchFavorites, toggleFavorite as apiToggle } from "../api/favorites";
import type { Product } from "../types/product";

type FavoriteState = {
  favorites: Product[];
  isLoading: boolean;
  fetchMyFavorites: () => Promise<void>;
  toggle: (productId: number, product?: Product) => Promise<void>;
  isFavorite: (productId: number) => boolean;
};

export const useFavoriteStore = create<FavoriteState>((set, get) => ({
  favorites: [],
  isLoading: false,

  fetchMyFavorites: async () => {
    set({ isLoading: true });
    try {
      const favorites = await fetchFavorites();
      set({ favorites, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  toggle: async (productId: number, _product?: Product) => {
    try {
      await apiToggle(productId);
      await get().fetchMyFavorites();
      
    } catch (error) {
      console.error("Ошибка при переключении избранного", error);
      await get().fetchMyFavorites();
    }
  },

  isFavorite: (productId: number) => {
    return get().favorites.some((p) => p.id === productId);
  },
}));