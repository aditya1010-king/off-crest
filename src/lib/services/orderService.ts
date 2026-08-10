import "server-only";
import { orderRepository, type OrderRecord } from "@/lib/repositories/orderRepository";
import { generateOrderNumber } from "@/lib/utils";
import type { CartItem, Order, OrderStatus, ShippingDetails } from "@/lib/types";

// Assumption: adjust to your actual shipping policy. No free-shipping
// threshold for now - every order is charged this flat rate.
const SHIPPING_RATE = 79;

export interface PlaceOrderInput {
  items: CartItem[];
  shippingDetails: ShippingDetails;
  /**
   * When present, the order is created already paid/confirmed in a single
   * insert (used by the pay-first checkout flow, where payment happens
   * before any OFF CREST order record exists). When absent, the order is
   * created "pending"/"unpaid" as before.
   */
  payment?: {
    razorpayOrderId: string;
    razorpayPaymentId: string;
  };
}

/** Pure totals calculation, shared by order creation and by Razorpay order pricing
 *  (which needs a total before any OFF CREST order exists). Never trust a
 *  client-sent total - this is always recomputed from `items` server-side. */
export function calculateOrderTotals(items: CartItem[]) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = SHIPPING_RATE;
  const total = subtotal + shipping;
  return { subtotal, shipping, total };
}

/** Maps a DB order record (with joined items + address) to the app-level Order type. */
function toDomainOrder(record: OrderRecord): Order {
  return {
    id: record.id,
    orderNumber: record.order_number,
    customerName: record.customer_name,
    status: record.status,
    subtotal: Number(record.subtotal),
    shipping: Number(record.shipping),
    total: Number(record.total),
    paymentStatus: record.payment_status,
    razorpayOrderId: record.razorpay_order_id,
    razorpayPaymentId: record.razorpay_payment_id,
    createdAt: record.created_at,
    shippingDetails: {
      fullName: record.shipping_address.full_name,
      phone: record.shipping_address.phone,
      email: record.shipping_address.email,
      address: record.shipping_address.address,
      city: record.shipping_address.city,
      state: record.shipping_address.state,
      pincode: record.shipping_address.pincode,
    },
    items: record.items.map((item) => ({
      productId: item.product_id,
      slug: item.product_slug,
      name: item.product_name,
      image: item.product_image ?? "",
      size: item.size,
      quantity: item.quantity,
      price: Number(item.price),
    })),
  };
}

/**
 * Business logic layer for orders. This is what API routes / Server
 * Actions call - never the repository directly. Server-side totals are
 * recalculated here from `items` rather than trusted from the client, so
 * a tampered client-side total can never be persisted.
 */
export const orderService = {
  async placeOrder({ items, shippingDetails, payment }: PlaceOrderInput): Promise<Order> {
    if (!items.length) throw new Error("Cannot place an order with no items.");

    const { subtotal, shipping, total } = calculateOrderTotals(items);
    const orderNumber = generateOrderNumber();

    const address = await orderRepository.createShippingAddress({
      full_name: shippingDetails.fullName,
      phone: shippingDetails.phone,
      email: shippingDetails.email,
      address: shippingDetails.address,
      city: shippingDetails.city,
      state: shippingDetails.state,
      pincode: shippingDetails.pincode,
    });

    const order = await orderRepository.createOrder({
      order_number: orderNumber,
      customer_name: shippingDetails.fullName,
      shipping_address_id: address.id,
      subtotal,
      shipping,
      total,
      status: payment ? "confirmed" : "pending",
      payment_status: payment ? "paid" : "unpaid",
      razorpay_order_id: payment?.razorpayOrderId ?? null,
      razorpay_payment_id: payment?.razorpayPaymentId ?? null,
    });

    const orderItems = await orderRepository.createOrderItems(
      items.map((item) => ({
        order_id: order.id,
        product_id: item.productId,
        product_slug: item.slug,
        product_name: item.name,
        product_image: item.image || null,
        size: item.size,
        quantity: item.quantity,
        price: item.price,
      }))
    );

    return toDomainOrder({ ...order, items: orderItems, shipping_address: address });
  },

  async getOrderByOrderNumber(orderNumber: string): Promise<Order | null> {
    const record = await orderRepository.getOrderByOrderNumber(orderNumber);
    return record ? toDomainOrder(record) : null;
  },

  async listOrders(): Promise<Order[]> {
    const records = await orderRepository.listOrders();
    return records.map(toDomainOrder);
  },

  async updateOrderStatus(orderId: string, status: OrderStatus): Promise<void> {
    await orderRepository.updateOrderStatus(orderId, status);
  },
};
