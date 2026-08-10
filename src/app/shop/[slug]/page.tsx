import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getAllSlugs, getProductBySlug, getRelatedProducts } from "@/lib/products";
import { ProductGallery } from "@/components/product/ProductGallery";
import { PurchasePanel } from "@/components/product/PurchasePanel";
import { ProductTabs } from "@/components/product/ProductTabs";
import { RelatedProducts } from "@/components/product/RelatedProducts";

interface ProductPageProps {
  params: { slug: string };
}

// Pre-render every product page at build time - fast loads, no client fetch.
export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Product Not Found — OFF CREST" };
  return {
    title: `${product.name} — OFF CREST`,
    description: product.shortDescription,
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <main id="main-content" className="pt-24 md:pt-28 pb-24 px-5 md:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-xs opacity-50 mb-8 uppercase tracking-wider">
          <Link href="/" className="hover:opacity-100">Home</Link>
          <ChevronRight size={12} />
          <Link href="/shop" className="hover:opacity-100">Shop</Link>
          <ChevronRight size={12} />
          <span className="opacity-80">{product.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          <ProductGallery images={product.images} name={product.name} />
          <PurchasePanel product={product} />
        </div>

        <ProductTabs product={product} />
        <RelatedProducts products={related} />
      </div>
    </main>
  );
}
