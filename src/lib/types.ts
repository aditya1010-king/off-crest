/**
 * Shared domain types for OFF CREST.
 *
 * IMPORTANT: `Product` is intentionally shaped to match what a future
 * Supabase `products` table would look like (id, slug, price, images[]…).
 * Phase 1 reads this shape from a local JSON file. Later, only
 * `src/lib/products.ts` (the data-access layer) needs to change to fetch
 * from Supabase instead — every component that consumes `Product` stays
 * untouched.
 */

export type ProductCategory = "Hoodies" | "Jackets" | "Tees" | "Bottoms" | "Accessories";
export type ProductCollection = "Comic" | "Cars" | "Core";
export type ProductBadge = "NEW" | "HOT" | "LIMITED" | "BESTSELLER";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  collection: ProductCollection;
  price: number;
  compareAtPrice?: number;
  shortDescription: string;
  description: string;
  material: string;
  washInstructions: string;
  shippingInfo: string;
  images: string[];
  sizes: string[];
  badge?: ProductBadge;
  inStock: boolean;
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
}

export interface ShippingDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

import type { OrderStatus, PaymentStatus } from "@/lib/supabase/database.types";

export type { OrderStatus, PaymentStatus };

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  shippingDetails: ShippingDetails;
  createdAt: string;
}
