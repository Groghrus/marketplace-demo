import type { Category } from "../types";

export const categories: Category[] = [
  { id: "cat1", name: "Электроника", slug: "electronics", parentId: null, image: "https://picsum.photos/seed/cat1/400/300" },
  { id: "cat2", name: "Одежда", slug: "clothing", parentId: null, image: "https://picsum.photos/seed/cat2/400/300" },
  { id: "cat3", name: "Дом и сад", slug: "home-garden", parentId: null, image: "https://picsum.photos/seed/cat3/400/300" },
  { id: "cat4", name: "Книги", slug: "books", parentId: null, image: "https://picsum.photos/seed/cat4/400/300" },
  { id: "cat5", name: "Спорт", slug: "sports", parentId: null, image: "https://picsum.photos/seed/cat5/400/300" },
  { id: "cat1a", name: "Смартфоны", slug: "smartphones", parentId: "cat1", image: "https://picsum.photos/seed/cat1a/400/300" },
  { id: "cat1b", name: "Ноутбуки", slug: "laptops", parentId: "cat1", image: "https://picsum.photos/seed/cat1b/400/300" },
  { id: "cat1c", name: "Наушники", slug: "headphones", parentId: "cat1", image: "https://picsum.photos/seed/cat1c/400/300" },
  { id: "cat2a", name: "Мужская", slug: "mens", parentId: "cat2", image: "https://picsum.photos/seed/cat2a/400/300" },
  { id: "cat2b", name: "Женская", slug: "womens", parentId: "cat2", image: "https://picsum.photos/seed/cat2b/400/300" },
];

export function getCategoryPath(categoryId: string): Category[] {
  const path: Category[] = [];
  let current = categories.find((c) => c.id === categoryId);
  while (current) {
    path.unshift(current);
    current = current.parentId ? categories.find((c) => c.id === current!.parentId) : undefined;
  }
  return path;
}
