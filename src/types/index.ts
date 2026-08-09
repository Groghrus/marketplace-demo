export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  oldPrice?: number;
  images: string[];
  categoryId: string;
  sellerId: string;
  rating: number;
  reviewCount: number;
  stock: number;
  tags: string[];
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  image?: string;
}

export interface Seller {
  id: string;
  name: string;
  description: string;
  rating: number;
  joinedAt: string;
  productCount: number;
  avatar?: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  text: string;
  createdAt: string;
  status: "pending" | "approved" | "rejected";
  image?: string;
}

export interface CartItem {
  productId: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

export interface Order {
  id: string;
  items: { productId: string; title: string; price: number; quantity: number }[];
  total: number;
  status: "pending" | "paid" | "shipped" | "delivered" | "cancelled";
  customerName: string;
  customerEmail: string;
  address: string;
  createdAt: string;
}
