import { api } from "./client";
import type { Product } from "../types/product";

export type ProductFilters = {
  search?: string;
  brand?: string;
  max_price?: number;
  category_id?: number | string;
};

export async function fetchProducts(filters?: ProductFilters): Promise<Product[]> {
  const { data } = await api.get<Product[]>("/products", {
    params: filters,
  });
  return data;
}

export async function createProduct(product: any): Promise<Product> {
  const { data } = await api.post<Product>("/products", product);
  return data;
}

export async function updateProduct(id: number, product: any): Promise<Product> {
  const { data } = await api.put<Product>(`/products/${id}`, product);
  return data;
}

export async function deleteProduct(id: number): Promise<void> {
  await api.delete(`/products/${id}`);
}