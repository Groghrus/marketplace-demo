import type { Seller } from "../types";
import { sellers } from "../data/sellers";

export async function fetchSellerById(id: string): Promise<Seller | undefined> {
  await new Promise((r) => setTimeout(r, 80));
  return sellers.find((s) => s.id === id);
}
