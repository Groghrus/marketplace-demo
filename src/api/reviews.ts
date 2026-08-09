import type { Review } from "../types";
import { reviews } from "../data/reviews";

export async function fetchReviewsByProduct(productId: string): Promise<Review[]> {
  await new Promise((r) => setTimeout(r, 150));
  return reviews.filter((r) => r.productId === productId && r.status === "approved");
}

export async function fetchAllReviewsByProduct(productId: string): Promise<Review[]> {
  await new Promise((r) => setTimeout(r, 150));
  return reviews.filter((r) => r.productId === productId);
}

export async function fetchPendingReviews(): Promise<Review[]> {
  await new Promise((r) => setTimeout(r, 200));
  return reviews.filter((r) => r.status === "pending");
}

export async function approveReview(id: string): Promise<void> {
  await new Promise((r) => setTimeout(r, 200));
  const r = reviews.find((r) => r.id === id);
  if (r) r.status = "approved";
}

export async function rejectReview(id: string): Promise<void> {
  await new Promise((r) => setTimeout(r, 200));
  const r = reviews.find((r) => r.id === id);
  if (r) r.status = "rejected";
}

export async function createReview(input: Omit<Review, "id" | "createdAt" | "status">): Promise<Review> {
  await new Promise((r) => setTimeout(r, 300));
  const review: Review = {
    ...input,
    id: `r${Date.now()}`,
    status: "pending",
    createdAt: new Date().toISOString().slice(0, 10),
  };
  reviews.push(review);
  return review;
}
