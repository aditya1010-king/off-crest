"use client";

import { MessageCircle } from "lucide-react";
import type { Order } from "@/lib/types";
import { ORDER_COMPLETION_PROVIDER } from "@/config/orderCompletion";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { RazorpayCheckout } from "./RazorpayCheckout";

/**
 * Renders the order-completion action on the Success page. This is the
 * single component that changes based on provider - everything upstream
 * (Checkout page, Success page, order generation) stays the same. Flip
 * ORDER_COMPLETION_PROVIDER in src/config/orderCompletion.ts to switch.
 */
export function CompleteOrderAction({ order }: { order: Order }) {
  if (ORDER_COMPLETION_PROVIDER === "whatsapp") {
    return (
      <a
        href={buildWhatsAppLink(order)}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex items-center justify-center gap-2 font-mono text-sm font-bold uppercase tracking-wider px-7 py-4 rounded-sm bg-[#25D366] text-ink shadow-panel hover:-translate-y-0.5 transition-transform"
      >
        <MessageCircle size={18} /> Complete Order on WhatsApp
      </a>
    );
  }

  if (ORDER_COMPLETION_PROVIDER === "razorpay") {
    return <RazorpayCheckout order={order} />;
  }

  return null;
}
