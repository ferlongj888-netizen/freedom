import { api } from "./client";
import type { Product } from "../types/product";

export async function fetchFavorites(): Promise<Product[]> {
  const { data } = await api.get<Product[]>("/favorites");
  return data;
}

export async function toggleFavorite(productId: number): Promise<boolean> {
  const { data } = await api.post<{ is_favorite: boolean }>(`/favorites/${productId}/toggle`);
  return data.is_favorite;
}