"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import type { CartItem } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { QuantitySelector } from "@/components/product/QuantitySelector";

export function CartLineItem({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-4 md:gap-6 py-6 border-b border-charcoal-light">
      <Link href={`/shop/${item.slug}`} className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0 rounded-md overflow-hidden border-2 border-ink">
        <Image src={item.image} alt={item.name} fill sizes="128px" className="object-cover" />
      </Link>

      <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
        <div className="flex-1">
          <Link href={`/shop/${item.slug}`} className="font-display text-lg md:text-xl leading-tight hover:text-crest-red transition-colors">
            {item.name}
          </Link>
          <p className="font-mono text-xs opacity-55 mt-1 uppercase tracking-wider">Size {item.size}</p>
          <p className="font-mono text-sm font-bold text-crest-red mt-2 sm:hidden">{formatPrice(item.price)}</p>
        </div>

        <div className="flex items-center justify-between sm:flex-col sm:items-end gap-3">
          <QuantitySelector value={item.quantity} onChange={(q) => updateQuantity(item.productId, item.size, q)} />
          <p className="font-mono text-sm font-bold hidden sm:block">{formatPrice(item.price * item.quantity)}</p>
          <button
            onClick={() => removeItem(item.productId, item.size)}
            className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider opacity-60 hover:opacity-100 hover:text-crest-red transition-colors"
            aria-label={`Remove ${item.name} from cart`}
          >
            <Trash2 size={14} /> Remove
          </button>
        </div>
      </div>
    </div>
  );
}
