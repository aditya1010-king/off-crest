"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, MessageCircle } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Order } from "@/lib/types";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function OrderSuccessPage() {
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    const raw = window.sessionStorage.getItem("offcrest_last_order");
    setOrder(raw ? (JSON.parse(raw) as Order) : null);
  }, []);

  // Loading (avoids flash before we know if an order exists).
  if (order === undefined) {
    return <main id="main-content" className="min-h-screen" aria-busy="true" />;
  }

  // No order in this session - most likely a direct visit to this URL.
  if (order === null) {
    return (
      <main id="main-content" className="pt-24 pb-24 px-5 md:px-8 min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className="font-display text-3xl mb-3">No recent order found</h1>
          <p className="opacity-60 text-sm mb-8">Place an order to see your confirmation here.</p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-wider px-7 py-4 rounded-sm bg-crest-red text-paper shadow-panel"
          >
            Go to Shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="pt-28 pb-24 px-5 md:px-8 min-h-screen">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-crest-red mb-6"
        >
          <CheckCircle2 size={40} className="text-paper" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
          <h1 className="font-display text-4xl md:text-5xl leading-none mb-3">Order Placed!</h1>
          <p className="opacity-70 text-sm md:text-base mb-1">
            Thank you for shopping with <span className="text-crest-red font-bold">OFF CREST</span>, {order.customerName.split(" ")[0]}.
          </p>
          <p className="font-mono text-xs opacity-50 uppercase tracking-widest mb-2">Order #{order.orderNumber}</p>
          <p className="opacity-60 text-xs md:text-sm max-w-sm mx-auto mb-10">
            Your payment is confirmed and your order is on its way to being packed.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="text-left bg-charcoal border-2 border-charcoal-light rounded-md p-6 md:p-7 mb-6"
        >
          <h2 className="font-display text-xl mb-4">Order Details</h2>
          <div className="flex flex-col gap-4 mb-5">
            {order.items.map((item) => (
              <div key={`${item.productId}-${item.size}`} className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-sm overflow-hidden border border-ink flex-shrink-0">
                  <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.name}</p>
                  <p className="font-mono text-xs opacity-55">Size {item.size} &times; {item.quantity}</p>
                </div>
                <p className="font-mono text-sm font-bold flex-shrink-0">{formatPrice(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center pt-4 border-t border-charcoal-light font-mono text-sm">
            <span className="opacity-65">Shipping to</span>
            <span className="text-right">{order.shippingDetails.city}, {order.shippingDetails.state}</span>
          </div>
          <div className="flex justify-between items-center pt-3 font-mono">
            <span className="uppercase tracking-wider text-sm">Order Total</span>
            <span className="font-display text-2xl text-crest-red">{formatPrice(order.total)}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="mb-4 flex flex-col gap-3"
        >
          <div className="w-full flex items-center justify-center gap-2 font-mono text-sm font-bold uppercase tracking-wider px-7 py-4 rounded-sm bg-emerald-600 text-paper">
            <CheckCircle2 size={18} /> Payment Confirmed
          </div>
          <a
            href={buildWhatsAppLink(order)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 font-mono text-xs font-medium uppercase tracking-wider px-6 py-3 rounded-sm border border-charcoal-light opacity-70 hover:opacity-100 transition-opacity"
          >
            <MessageCircle size={15} /> Questions? Message us on WhatsApp
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.5 }}>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider opacity-70 hover:opacity-100 transition-opacity"
          >
            Continue Shopping <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
