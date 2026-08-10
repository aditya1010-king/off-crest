import { NextRequest, NextResponse } from "next/server";
import { orderService } from "@/lib/services/orderService";
import { isValidCartItems, isValidShippingDetails } from "@/lib/validation";
import type { CartItem, ShippingDetails } from "@/lib/types";

interface PlaceOrderRequestBody {
  items: CartItem[];
  shippingDetails: ShippingDetails;
}

/**
 * Direct order creation without payment. Not used by the current checkout
 * flow (see /api/razorpay/verify, which creates the order only after a
 * payment is verified) - kept available for a future no-payment path such
 * as Cash on Delivery.
 */
export async function POST(request: NextRequest) {
  let body: PlaceOrderRequestBody;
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

  try {
    const order = await orderService.placeOrder({ items: body.items, shippingDetails: body.shippingDetails });
    return NextResponse.json({ order }, { status: 201 });
  } catch (err) {
    console.error("Failed to place order:", err);
    return NextResponse.json({ error: "Something went wrong saving your order. Please try again." }, { status: 500 });
  }
}
