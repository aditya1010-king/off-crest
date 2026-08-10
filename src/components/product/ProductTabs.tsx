"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/types";

const TABS = ["Description", "Material", "Wash Care", "Shipping"] as const;

export function ProductTabs({ product }: { product: Product }) {
  const [active, setActive] = useState<(typeof TABS)[number]>("Description");

  const content: Record<(typeof TABS)[number], string> = {
    Description: product.description,
    Material: product.material,
    "Wash Care": product.washInstructions,
    Shipping: product.shippingInfo,
  };

  return (
    <div className="mt-10">
      <div role="tablist" aria-label="Product information" className="flex gap-1 border-b-2 border-charcoal-light overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={active === tab}
            onClick={() => setActive(tab)}
            className={cn(
              "font-mono text-xs uppercase tracking-wider px-4 py-3 whitespace-nowrap border-b-2 -mb-0.5 transition-colors",
              active === tab ? "border-crest-red text-paper" : "border-transparent opacity-55 hover:opacity-85"
            )}
          >
            {tab}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="py-6 text-sm leading-relaxed opacity-75 max-w-2xl">
        {content[active]}
      </div>
    </div>
  );
}
