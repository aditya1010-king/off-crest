"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, ShoppingBag, Check } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { ProductArt } from "@/components/ui/ProductArt";
import { ProductBadgeTag } from "@/components/ui/ProductBadgeTag";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  function quickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    // Quick add uses the first available size; shoppers who want a specific
    // size use the product detail page.
    addItem(product, product.sizes[0] ?? "M", 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  }

  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : null;

  return (
    <Link href={`/shop/${product.slug}`} className="group relative flex flex-col w-full">
      <div className="card-panel relative overflow-hidden rounded-md bg-charcoal" style={{ aspectRatio: "4/5" }}>
        <ProductArt src={product.images[0] ?? ""} alt={product.name} priority={priority} className="halftone-red" />
        <ProductBadgeTag badge={product.badge} />
        {discount && (
          <span className="font-mono absolute top-3 right-3 z-10 px-2 py-1 text-[11px] font-bold rounded-sm border-2 border-ink bg-yellow text-ink"
            style={{ boxShadow: "3px 3px 0 rgba(0,0,0,0.5)" }}>
            -{discount}%
          </span>
        )}

        <div className="absolute left-0 right-0 bottom-0 flex gap-2 p-3 translate-y-[120%] group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-ink/90 to-transparent">
          <span className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-bold uppercase font-mono rounded-sm bg-paper text-ink">
            <Eye size={14} /> View
          </span>
          <button
            onClick={quickAdd}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-bold uppercase font-mono rounded-sm bg-crest-red text-paper transition-colors"
            aria-label={`Quick add ${product.name} to cart`}
          >
            {justAdded ? <Check size={14} /> : <ShoppingBag size={14} />}
            {justAdded ? "Added" : "Add"}
          </button>
        </div>
      </div>

      <div className="mt-3 px-0.5">
        <p className="font-mono text-[10px] uppercase tracking-widest opacity-60">{product.category}</p>
        <h3 className="font-display text-base leading-tight mt-0.5 text-paper">{product.name}</h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-mono font-bold text-crest-red">{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <span className="font-mono text-sm line-through opacity-40">{formatPrice(product.compareAtPrice)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
