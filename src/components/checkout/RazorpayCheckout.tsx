"use client";

import { useState } from "react";
import Script from "next/script";
import { motion } from "framer-motion";
import { CreditCard, Loader2, CheckCircle2, AlertTriangle } from "lucide-react";
import type { Order } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, handler: (...args: unknown[]) => void) => void;
    };
  }
}

type PayState = "idle" | "loading" | "paid" | "failed";

/**
 * Razorpay Standard Checkout for the order's completion step. This
 * component owns its own "has it been paid yet" state so the Success page
 * doesn't need to change when this swaps for/alongside WhatsApp.
 */
export function RazorpayCheckout({ order }: { order: Order }) {
  const [scriptReady, setScriptReady] = useState(false);
  const [state, setState] = useState<PayState>(order.paymentStatus === "paid" ? "paid" : "idle");
  const [error, setError] = useState<string | null>(null);

  async function handlePay() {
    if (!scriptReady) return;
    setState("loading");
    setError(null);

    try {
      const createRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderNumber: order.orderNumber }),
      });
      const createData = await createRes.json();
      if (!createRes.ok) throw new Error(createData.error || "Could not start payment.");

      const razorpay = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: createData.amount,
        currency: createData.currency,
        name: "OFF CREST",
        description: `Order ${order.orderNumber}`,
        order_id: createData.razorpayOrderId,
        prefill: {
          name: order.customerName,
          email: order.shippingDetails.email,
          contact: order.shippingDetails.phone,
        },
        theme: { color: "#D6402F" },
        handler: async (response: unknown) => {
          const r = response as {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          };
          try {
            const verifyRes = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ orderNumber: order.orderNumber, ...r }),
            });
            const verifyData = await verifyRes.json();
            if (verifyRes.ok && verifyData.verified) {
              setState("paid");
            } else {
              setState("failed");
              setError("Payment could not be verified. If money was deducted, contact us with your order ID.");
            }
          } catch {
            setState("failed");
            setError("Payment could not be verified. If money was deducted, contact us with your order ID.");
          }
        },
        modal: {
          ondismiss: () => setState("idle"),
        },
      });

      razorpay.on("payment.failed", () => {
        setState("failed");
        setError("Payment failed. You can try again.");
      });

      razorpay.open();
    } catch (err) {
      setState("failed");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (state === "paid") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full flex items-center justify-center gap-2 font-mono text-sm font-bold uppercase tracking-wider px-7 py-4 rounded-sm bg-emerald-600 text-paper"
      >
        <CheckCircle2 size={18} /> Payment Confirmed
      </motion.div>
    );
  }

  return (
    <div className="w-full">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" onLoad={() => setScriptReady(true)} />
      <button
        type="button"
        onClick={handlePay}
        disabled={!scriptReady || state === "loading"}
        className="w-full flex items-center justify-center gap-2 font-mono text-sm font-bold uppercase tracking-wider px-7 py-4 rounded-sm bg-crest-red text-paper shadow-panel hover:-translate-y-0.5 transition-transform disabled:opacity-60 disabled:pointer-events-none"
      >
        {state === "loading" ? <Loader2 size={18} className="animate-spin" /> : <CreditCard size={18} />}
        {state === "loading" ? "Opening secure checkout…" : `Pay ${formatPrice(order.total)} with Razorpay`}
      </button>
      {error && (
        <p className="flex items-start gap-2 mt-3 text-xs text-crest-red" role="alert">
          <AlertTriangle size={14} className="flex-shrink-0 mt-0.5" />
          {error}
        </p>
      )}
    </div>
  );
}
