import type { Order } from "../types";
import { orders } from "../data/orders";

export async function fetchOrders(): Promise<Order[]> {
  await new Promise((r) => setTimeout(r, 200));
  return [...orders];
}

export async function createOrder(input: Omit<Order, "id" | "createdAt">): Promise<Order> {
  await new Promise((r) => setTimeout(r, 400));
  const order: Order = {
    ...input,
    id: `ORD-${Date.now()}`,
    createdAt: new Date().toISOString().slice(0, 10),
  };
  orders.push(order);
  return order;
}
