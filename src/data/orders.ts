import type { Order } from "../types";

export const orders: Order[] = [
  {
    id: "ORD-001",
    items: [{ productId: "p1", title: "iPhone 15 Pro Max", price: 129990, quantity: 1 }],
    total: 129990,
    status: "delivered",
    customerName: "Иван Петров",
    customerEmail: "ivan@example.com",
    address: "г. Москва, ул. Ленина, д. 10, кв. 5",
    createdAt: "2026-06-15",
  },
  {
    id: "ORD-002",
    items: [
      { productId: "p5", title: "Sony WH-1000XM5", price: 34990, quantity: 1 },
      { productId: "p6", title: "AirPods Pro 2", price: 24990, quantity: 1 },
    ],
    total: 59980,
    status: "shipped",
    customerName: "Анна Смирнова",
    customerEmail: "anna@example.com",
    address: "г. Санкт-Петербург, Невский пр., д. 20, кв. 12",
    createdAt: "2026-06-20",
  },
];
