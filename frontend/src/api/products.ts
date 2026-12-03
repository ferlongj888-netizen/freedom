import { api } from "./client";
import type { Product } from "../types/product";

export type ProductFilters = {
  search?: string;
  brand?: string;
  max_price?: number;
};

export async function fetchProducts(filters?: ProductFilters): Promise<Product[]> {
  const { data } = await api.get<Product[]>("/products", {
    params: filters,
  });
  return data;
}

// --- НОВЫЕ ФУНКЦИИ ДЛЯ АДМИНКИ ---

export async function createProduct(product: Omit<Product, "id">): Promise<Product> {
  const { data } = await api.post<Product>("/products", product);
  return data;
}

export async function deleteProduct(id: number): Promise<void> {
  await api.delete(`/products/${id}`);
}

export async function updateProduct(id: number, product: Partial<Product>): Promise<Product> {
  const { data } = await api.put<Product>(`/products/${id}`, product);
  return data;
}