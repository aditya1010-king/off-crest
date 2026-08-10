"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Truck, PartyPopper } from "lucide-react";
import { FREE_SHIPPING_THRESHOLD } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

export function FreeShippingProgress({ subtotal }: { subtotal: number }) {
  const reduce = useReducedMotion();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const percent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const unlocked = remaining === 0;

  return (
    <div className="p-4 rounded-md bg-charcoal border-2 border-charcoal-light mb-6" role="status">
      <div className="flex items-center gap-2 mb-3 font-mono text-xs uppercase tracking-wider">
        {unlocked ? <PartyPopper size={15} className="text-yellow" /> : <Truck size={15} className="text-crest-red" />}
        {unlocked ? (
          <span>You&apos;ve unlocked free shipping</span>
        ) : (
          <span>
            Add <span className="text-crest-red font-bold">{formatPrice(remaining)}</span> more for free shipping
          </span>
        )}
      </div>
      <div className="h-2 rounded-full bg-charcoal-light overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-crest-red"
          initial={false}
          animate={{ width: `${percent}%` }}
          transition={reduce ? { duration: 0 } : { duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
        />
      </div>
    </div>
  );
}
