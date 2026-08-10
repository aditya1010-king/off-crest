import { NextRequest, NextResponse } from "next/server";
import { calculateOrderTotals } from "@/lib/services/orderService";
import { isValidCartItems, isValidShippingDetails } from "@/lib/validation";
import { getRazorpayClient } from "@/lib/razorpay";
import type { CartItem, ShippingDetails } from "@/lib/types";

interface CreateOrderBody {
  items: CartItem[];
  shippingDetails: ShippingDetails;
}

/**
 * POST /api/razorpay/create-order
 *
 * Pay-first flow: this prices and creates the Razorpay order directly from
 * the cart, BEFORE any OFF CREST order exists in Supabase. The OFF CREST
 * order itself is only created in /api/razorpay/verify, once payment is
 * confirmed - so a customer who cancels or fails payment never leaves a
 * "pending" order behind.
 *
 * The amount is always recomputed here from `items` server-side, never
 * trusted from the client.
 */
export async function POST(request: NextRequest) {
  let body: CreateOrderBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!isValidCartItems(body.items)) {
    return NextResponse.json({ error: "Cart items are missing or invalid." }, { status: 400 });
  }
  if (!isValidShippingDetails(body.shippingDetails)) {
    return NextResponse.json({ error: "Shipping details are missing or invalid." }, { status: 400 });
  }

  const { total } = calculateOrderTotals(body.items);
  const amountInPaise = Math.round(total * 100);

  if (amountInPaise < 100) {
    return NextResponse.json({ error: "Order amount is below the minimum payable amount." }, { status: 400 });
  }

  try {
    const razorpay = getRazorpayClient();
    const razorpayOrder = await razorpay.orders.create({
      amount: amountInPaise,
      currency: process.env.RAZORPAY_CURRENCY || "INR",
      receipt: `oc_${Date.now()}`,
    });

    return NextResponse.json({
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
    });
  } catch (err) {
    console.error("Failed to create Razorpay order:", err);
    const statusCode = (err as { statusCode?: number })?.statusCode;
    return NextResponse.json(
      { error: "Could not start payment. Please try again." },
      { status: statusCode === 401 ? 401 : 500 }
    );
  }
}
