import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { orderService } from "@/lib/services/orderService";
import { isValidCartItems, isValidShippingDetails } from "@/lib/validation";
import type { CartItem, ShippingDetails } from "@/lib/types";

interface VerifyBody {
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
  items?: CartItem[];
  shippingDetails?: ShippingDetails;
}

/**
 * POST /api/razorpay/verify
 *
 * Pay-first flow: this is where the OFF CREST order actually gets created.
 * Steps, in order:
 *   1. Recompute the HMAC-SHA256 signature server-side and compare it - the
 *      client-side "success" callback is never trusted on its own.
 *   2. Only if it matches, create the order in Supabase, already stamped
 *      paid/confirmed with the Razorpay ids.
 *
 * If the signature is invalid, no order is created at all - nothing to
 * clean up, since payment-first means no order existed before this call.
 */
export async function POST(request: NextRequest) {
  let body: VerifyBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, items, shippingDetails } = body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return NextResponse.json({ error: "Missing payment fields." }, { status: 400 });
  }
  if (!isValidCartItems(items)) {
    return NextResponse.json({ error: "Cart items are missing or invalid." }, { status: 400 });
  }
  if (!isValidShippingDetails(shippingDetails)) {
    return NextResponse.json({ error: "Shipping details are missing or invalid." }, { status: 400 });
  }

  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) {
    console.error("RAZORPAY_KEY_SECRET is not set.");
    return NextResponse.json({ error: "Payment verification is not configured." }, { status: 500 });
  }

  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    return NextResponse.json({ verified: false, error: "Signature mismatch." }, { status: 400 });
  }

  // Signature is genuine - the payment is real. From here on, any failure
  // must be surfaced as "payment succeeded, order needs manual recovery",
  // never as "payment failed" (the customer's money has already moved).
  try {
    const order = await orderService.placeOrder({
      items,
      shippingDetails,
      payment: { razorpayOrderId: razorpay_order_id, razorpayPaymentId: razorpay_payment_id },
    });
    return NextResponse.json({ verified: true, order });
  } catch (err) {
    console.error(
      `Payment ${razorpay_payment_id} verified but order creation failed. Needs manual recovery:`,
      err
    );
    return NextResponse.json(
      {
        verified: true,
        orderCreated: false,
        razorpayPaymentId: razorpay_payment_id,
        error:
          "Your payment went through, but we couldn't save your order automatically. Please contact support with this payment ID.",
      },
      { status: 200 }
    );
  }
}
