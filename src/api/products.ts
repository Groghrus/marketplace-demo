import type { Product } from "../types";
import { products } from "../data/products";

export async function fetchProducts(): Promise<Product[]> {
  await new Promise((r) => setTimeout(r, 200));
  return [...products];
}

export async function fetchProductById(id: string): Promise<Product | undefined> {
  await new Promise((r) => setTimeout(r, 100));
  return products.find((p) => p.id === id);
}

export async function fetchProductsBySeller(sellerId: string): Promise<Product[]> {
  await new Promise((r) => setTimeout(r, 150));
  return products.filter((p) => p.sellerId === sellerId);
}

export async function fetchProductsByCategory(categoryId: string): Promise<Product[]> {
  await new Promise((r) => setTimeout(r, 150));
  return products.filter((p) => p.categoryId === categoryId);
}
