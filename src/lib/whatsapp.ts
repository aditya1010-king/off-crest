import type { Order } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { WHATSAPP_BUSINESS_NUMBER } from "@/config/orderCompletion";

/** Builds the human-readable order summary sent as the WhatsApp message body. */
export function buildWhatsAppMessage(order: Order): string {
  const productLines = order.items
    .map((item) => `- ${item.name} (Size ${item.size}) x${item.quantity} — ${formatPrice(item.price * item.quantity)}`)
    .join("\n");

  const { shippingDetails: s } = order;

  return [
    `Hi OFF CREST! I have a question about my order.`,
    ``,
    `*Order ID:* ${order.orderNumber}`,
    `*Name:* ${order.customerName}`,
    `*Phone:* ${s.phone}`,
    `*Shipping Address:* ${s.address}, ${s.city}, ${s.state} ${s.pincode}`,
    ``,
    `*Items:*`,
    productLines,
    ``,
    `*Total Amount:* ${formatPrice(order.total)}`,
  ].join("\n");
}

/** Builds the wa.me deep link that opens WhatsApp with the message pre-filled. */
export function buildWhatsAppLink(order: Order): string {
  const message = buildWhatsAppMessage(order);
  return `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(message)}`;
}
