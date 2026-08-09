import type { Category } from "../types";
import { categories } from "../data/categories";

export async function fetchCategories(): Promise<Category[]> {
  await new Promise((r) => setTimeout(r, 100));
  return [...categories];
}

export async function fetchCategoryById(id: string): Promise<Category | undefined> {
  await new Promise((r) => setTimeout(r, 80));
  return categories.find((c) => c.id === id);
}

export async function fetchRootCategories(): Promise<Category[]> {
  await new Promise((r) => setTimeout(r, 80));
  return categories.filter((c) => c.parentId === null);
}

export async function fetchSubcategories(parentId: string): Promise<Category[]> {
  await new Promise((r) => setTimeout(r, 80));
  return categories.filter((c) => c.parentId === parentId);
}
