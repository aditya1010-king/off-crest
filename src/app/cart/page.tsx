"use client";

import Link from "next/link";
import { ShoppingBag, ArrowLeft, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CartLineItem } from "@/components/cart/CartLineItem";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { FreeShippingProgress } from "@/components/cart/FreeShippingProgress";

export default function CartPage() {
  const { items, hydrated, itemCount, subtotal, shippingEstimate, total } = useCart();

  // Avoid a flash of "empty cart" before localStorage has hydrated.
  if (!hydrated) {
    return (
      <main id="main-content" className="pt-24 md:pt-28 pb-24 px-5 md:px-8 min-h-screen" aria-busy="true">
        <div className="max-w-5xl mx-auto animate-pulse">
          <div className="h-10 w-48 bg-charcoal rounded-sm mb-10" />
          <div className="h-32 bg-charcoal rounded-md mb-4" />
          <div className="h-32 bg-charcoal rounded-md" />
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main id="main-content" className="pt-24 md:pt-28 pb-24 px-5 md:px-8 min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <ShoppingBag size={48} strokeWidth={1.2} className="opacity-40 mx-auto mb-5" />
          <h1 className="font-display text-3xl mb-3">Your cart is empty</h1>
          <p className="opacity-60 text-sm mb-8">Looks like you haven&apos;t added anything yet. Let&apos;s fix that.</p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-wider px-7 py-4 rounded-sm bg-crest-red text-paper shadow-panel"
          >
            Start Shopping <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="pt-24 md:pt-28 pb-24 px-5 md:px-8 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl leading-none mb-10">Your Cart</h1>

        <FreeShippingProgress subtotal={subtotal} />

        <div className="grid lg:grid-cols-[1fr_360px] gap-10">
          <div>
            {items.map((item) => (
              <CartLineItem key={`${item.productId}-${item.size}`} item={item} />
            ))}
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider mt-6 opacity-70 hover:opacity-100 transition-opacity"
            >
              <ArrowLeft size={14} /> Continue Shopping
            </Link>
          </div>

          <OrderSummary subtotal={subtotal} shipping={shippingEstimate} total={total} itemCount={itemCount}>
            <Link
              href="/checkout"
              className="w-full flex items-center justify-center gap-2 font-mono text-sm font-bold uppercase tracking-wider px-7 py-4 rounded-sm bg-crest-red text-paper shadow-panel hover:-translate-y-0.5 transition-transform"
            >
              Proceed to Checkout <ArrowRight size={16} />
            </Link>
          </OrderSummary>
        </div>
      </div>
    </main>
  );
}
