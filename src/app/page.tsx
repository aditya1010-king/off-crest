import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Ticker } from "@/components/home/Ticker";
import { ProductRow } from "@/components/home/ProductRow";
import { CollectionSplit } from "@/components/home/CollectionSplit";
import { LimitedDrop } from "@/components/home/LimitedDrop";
import { Testimonials } from "@/components/home/Testimonials";
import { InstagramGallery } from "@/components/home/InstagramGallery";
import { Newsletter } from "@/components/home/Newsletter";
import { getAllProducts, getFeaturedProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "OFF CREST — Wear Your Fandom. Own Your Style.",
};

export default function HomePage() {
  const all = getAllProducts();
  const featured = getFeaturedProducts();
  const bestSellers = all
    .filter((p) => p.badge === "HOT" || p.badge === "BESTSELLER")
    .concat(all.filter((p) => !p.badge).slice(0, 2));
  const comicPicks = all.filter((p) => p.collection === "Comic").slice(0, 3);
  const carPicks = all.filter((p) => p.collection === "Cars").slice(0, 3);

  return (
    <main id="main-content">
      <Hero />
      <Ticker items={["Shipping Across India", "New Drops Every Friday", "Original Designs Only", "Join The Crew"]} />

      <ProductRow
        eyebrow="Curated Picks"
        title="Featured Products"
        subtitle="The pieces defining this season's rotation."
        products={featured}
        viewAllHref="/shop"
      />

      <ProductRow
        eyebrow="Community Favorites"
        title="Best Sellers"
        subtitle="Sold out and restocked, over and over."
        products={bestSellers.slice(0, 4)}
        viewAllHref="/shop?sort=bestseller"
      />

      <CollectionSplit
        tag="Chapter One"
        title="Comic-Inspired Collection"
        desc="Ink-splash graphics, panel-grid construction, and halftone texture pulled straight from the pages of an original OFF CREST universe."
        products={comicPicks}
        collection="Comic"
        accent="red"
      />

      <CollectionSplit
        reverse
        tag="Chapter Two"
        title="Performance Car Collection"
        desc="Built for the garage and the block. Racing-inspired panels and gear engineered to move as fast as you do."
        products={carPicks}
        collection="Cars"
        accent="blue"
      />

      <LimitedDrop />
      <Testimonials />
      <InstagramGallery />
      <Newsletter />
    </main>
  );
}
