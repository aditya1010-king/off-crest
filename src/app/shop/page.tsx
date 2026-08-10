import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllProducts } from "@/lib/products";
import { ShopPageClient } from "@/components/shop/ShopPageClient";

export const metadata: Metadata = {
  title: "Shop All — OFF CREST",
  description: "Browse the full OFF CREST launch collection — comic-inspired and performance-car streetwear.",
};

export default function ShopPage() {
  const products = getAllProducts();
  return (
    <Suspense fallback={null}>
      <ShopPageClient allProducts={products} />
    </Suspense>
  );
}
