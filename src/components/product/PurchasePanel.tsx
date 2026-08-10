"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingBag, Zap, Check, AlertCircle } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import { formatPrice, cn } from "@/lib/utils";
import { QuantitySelector } from "./QuantitySelector";

export function PurchasePanel({ product }: { product: Product }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [size, setSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);

  function validateSize() {
    if (!size) {
      setSizeError(true);
      return false;
    }
    setSizeError(false);
    return true;
  }

  function handleAddToCart() {
    if (!validateSize() || !size) return;
    addItem(product, size, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  function handleBuyNow() {
    if (!validateSize() || !size) return;
    addItem(product, size, quantity);
    router.push("/checkout");
  }

  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : null;

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest opacity-55">{product.category}</p>
      <h1 className="font-display text-4xl md:text-5xl leading-tight mt-1 mb-3">{product.name}</h1>
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-2xl font-bold text-crest-red">{formatPrice(product.price)}</span>
        {product.compareAtPrice && (
          <>
            <span className="font-mono text-base line-through opacity-40">{formatPrice(product.compareAtPrice)}</span>
            <span className="font-mono text-xs font-bold px-2 py-1 rounded-sm bg-yellow text-ink">-{discount}%</span>
          </>
        )}
      </div>

      <p className="text-sm opacity-70 leading-relaxed mb-8 max-w-md">{product.shortDescription}</p>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-xs uppercase tracking-widest opacity-60">Select Size</span>
          {sizeError && (
            <span className="flex items-center gap-1 text-xs text-crest-red font-mono">
              <AlertCircle size={13} /> Please select a size
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
          {product.sizes.map((s) => (
            <button
              key={s}
              role="radio"
              aria-checked={size === s}
              onClick={() => {
                setSize(s);
                setSizeError(false);
              }}
              className={cn(
                "font-mono text-sm w-12 h-12 rounded-sm border-2 transition-colors",
                size === s
                  ? "border-crest-red bg-crest-red text-paper"
                  : sizeError
                  ? "border-crest-red/60"
                  : "border-charcoal-light hover:border-paper-dim"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <span className="font-mono text-xs uppercase tracking-widest opacity-60 block mb-3">Quantity</span>
        <QuantitySelector value={quantity} onChange={setQuantity} />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleAddToCart}
          className="flex-1 flex items-center justify-center gap-2 font-mono text-sm font-bold uppercase tracking-wider px-7 py-4 rounded-sm border-2 border-paper hover:bg-paper hover:text-ink transition-colors"
        >
          {added ? <Check size={16} /> : <ShoppingBag size={16} />}
          {added ? "Added to Cart" : "Add to Cart"}
        </button>
        <button
          onClick={handleBuyNow}
          className="flex-1 flex items-center justify-center gap-2 font-mono text-sm font-bold uppercase tracking-wider px-7 py-4 rounded-sm bg-crest-red text-paper shadow-panel hover:-translate-y-0.5 transition-transform"
        >
          <Zap size={16} /> Buy Now
        </button>
      </div>

      {!product.inStock && (
        <p className="mt-4 font-mono text-xs text-crest-red uppercase tracking-wider">Currently out of stock</p>
      )}
    </div>
  );
}
