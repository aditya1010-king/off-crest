import productsData from "@/data/products.json";
import type { Product } from "./types";

/**
 * Data-access layer for products.
 *
 * Phase 1: reads from the local JSON file.
 * Phase 2 (later): swap the body of these functions to query Supabase.
 * Because every page calls these functions (never the JSON directly),
 * that swap requires touching only this file.
 */

const products = productsData as Product[];

export function getAllProducts(): Product[] {
  return products;
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.collection === product.collection)
    .slice(0, limit);
}

export function getAllSlugs(): string[] {
  return products.map((p) => p.slug);
}

export function getAllCategories(): string[] {
  return Array.from(new Set(products.map((p) => p.category)));
}

export function getAllCollections(): string[] {
  return Array.from(new Set(products.map((p) => p.collection)));
}
