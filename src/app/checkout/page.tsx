"use client";

import { useState } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Loader2, Lock } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { ShippingForm, validateShipping, type FormErrors } from "@/components/checkout/ShippingForm";
import { OrderSummary } from "@/components/cart/OrderSummary";
import type { Order, ShippingDetails } from "@/lib/types";

const EMPTY_SHIPPING: ShippingDetails = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
};

export default function CheckoutPage() {
  const { items, hydrated, itemCount, subtotal, shippingEstimate, total, clearCart } = useCart();
  const router = useRouter();
  const [values, setValues] = useState<ShippingDetails>(EMPTY_SHIPPING);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [scriptReady, setScriptReady] = useState(false);

  function handleChange(name: keyof ShippingDetails, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(null);

    const nextErrors = validateShipping(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstField = Object.keys(nextErrors)[0];
      if (firstField) document.getElementById(firstField)?.focus();
      return;
    }

    if (!scriptReady) {
      setSubmitError("Payment is still loading. Please try again in a moment.");
      return;
    }

    setSubmitting(true);

    try {
      // 1. Price and create the Razorpay order directly from the cart.
      // No OFF CREST order exists yet - it's only created after payment
      // is verified, so cancelling or failing here leaves nothing behind.
      const createRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, shippingDetails: values }),
      });
      const createData = await createRes.json();
      if (!createRes.ok) throw new Error(createData.error || "Could not start payment.");

      // 2. Open Razorpay's checkout modal.
      const razorpay = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: createData.amount,
        currency: createData.currency,
        name: "OFF CREST",
        description: `${itemCount} item${itemCount === 1 ? "" : "s"}`,
        order_id: createData.razorpayOrderId,
        prefill: {
          name: values.fullName,
          email: values.email,
          contact: values.phone,
        },
        theme: { color: "#D6402F" },
        handler: async (response: unknown) => {
          const r = response as {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          };
          try {
            // 3. Verify the signature server-side. The OFF CREST order is
            // only created inside this call, once payment is confirmed.
            const verifyRes = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ...r, items, shippingDetails: values }),
            });
            const verifyData = await verifyRes.json();

            if (verifyData.verified && verifyData.order) {
              const order = verifyData.order as Order;
              window.sessionStorage.setItem("offcrest_last_order", JSON.stringify(order));
              clearCart();
              router.push("/checkout/success");
              return;
            }

            if (verifyData.verified && verifyData.orderCreated === false) {
              // Payment succeeded but the order couldn't be saved - do NOT
              // tell the customer to pay again.
              setSubmitError(verifyData.error);
              setSubmitting(false);
              return;
            }

            setSubmitError(verifyData.error || "Payment could not be verified. Please contact support.");
            setSubmitting(false);
          } catch {
            setSubmitError("Payment could not be verified. If money was deducted, please contact support.");
            setSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => setSubmitting(false),
        },
      });

      razorpay.on("payment.failed", () => {
        setSubmitError("Payment failed. You can try again.");
        setSubmitting(false);
      });

      razorpay.open();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  if (hydrated && items.length === 0) {
    return (
      <main id="main-content" className="pt-24 md:pt-28 pb-24 px-5 md:px-8 min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className="font-display text-3xl mb-3">Nothing to check out</h1>
          <p className="opacity-60 text-sm mb-8">Your cart is empty. Add something you love first.</p>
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
    <main id="main-content" className="pt-24 md:pt-28 pb-24 px-5 md:px-8 min-h-screen">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" onLoad={() => setScriptReady(true)} />
      <div className="max-w-5xl mx-auto">
        <Link href="/cart" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider opacity-70 hover:opacity-100 mb-6">
          <ArrowLeft size={14} /> Back to Cart
        </Link>
        <h1 className="font-display text-4xl md:text-5xl leading-none mb-10">Checkout</h1>

        <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-[1fr_360px] gap-10" noValidate>
          <div>
            <h2 className="font-display text-2xl mb-5">Shipping Information</h2>
            <ShippingForm values={values} errors={errors} onChange={handleChange} />
          </div>

          <OrderSummary subtotal={subtotal} shipping={shippingEstimate} total={total} itemCount={itemCount}>
            {submitError && (
              <div className="flex items-start gap-2 mb-3 p-3 rounded-sm bg-crest-red/10 border border-crest-red text-xs" role="alert">
                <AlertCircle size={14} className="text-crest-red flex-shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}
            <button
              type="submit"
              disabled={submitting || !scriptReady}
              className="w-full flex items-center justify-center gap-2 font-mono text-sm font-bold uppercase tracking-wider px-7 py-4 rounded-sm bg-crest-red text-paper shadow-panel hover:-translate-y-0.5 transition-transform disabled:opacity-60 disabled:pointer-events-none"
            >
              {submitting ? <Loader2 size={15} className="animate-spin" /> : <Lock size={15} />}
              {submitting ? "Opening secure checkout…" : "Pay & Place Order"}
            </button>
            <p className="text-[11px] opacity-45 font-mono mt-3 text-center">
              You&apos;ll pay securely via Razorpay. Your order is placed the moment payment is confirmed.
            </p>
          </OrderSummary>
        </form>
      </div>
    </main>
  );
}
