import "server-only";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { Database, OrderStatus } from "@/lib/supabase/database.types";

type ShippingAddressInsert = Database["public"]["Tables"]["shipping_addresses"]["Insert"];
type OrderInsert = Database["public"]["Tables"]["orders"]["Insert"];
type OrderItemInsert = Database["public"]["Tables"]["order_items"]["Insert"];
type OrderRow = Database["public"]["Tables"]["orders"]["Row"];
type OrderItemRow = Database["public"]["Tables"]["order_items"]["Row"];
type ShippingAddressRow = Database["public"]["Tables"]["shipping_addresses"]["Row"];

export interface OrderRecord extends OrderRow {
  items: OrderItemRow[];
  shipping_address: ShippingAddressRow;
}

/**
 * Repository: talks to Supabase and nothing else. No order-number
 * generation, no totals math, no validation - that all lives in
 * src/lib/services/orderService.ts. Keeping this layer "dumb" is what
 * makes it easy to swap later (e.g. if products move to Supabase too,
 * or if a table gets split) without touching business logic.
 */
export const orderRepository = {
  async createShippingAddress(input: ShippingAddressInsert): Promise<ShippingAddressRow> {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase.from("shipping_addresses").insert(input).select().single();
    if (error) throw new Error(`Failed to save shipping address: ${error.message}`);
    return data;
  },

  async createOrder(input: OrderInsert): Promise<OrderRow> {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase.from("orders").insert(input).select().single();
    if (error) throw new Error(`Failed to save order: ${error.message}`);
    return data;
  },

  async createOrderItems(input: OrderItemInsert[]): Promise<OrderItemRow[]> {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase.from("order_items").insert(input).select();
    if (error) throw new Error(`Failed to save order items: ${error.message}`);
    return data;
  },

  async getOrderByOrderNumber(orderNumber: string): Promise<OrderRecord | null> {
    const supabase = getSupabaseServerClient();
    const { data: order, error } = await supabase
      .from("orders")
      .select()
      .eq("order_number", orderNumber)
      .maybeSingle();
    if (error) throw new Error(`Failed to fetch order: ${error.message}`);
    if (!order) return null;
    return this.hydrateOrder(order);
  },

  async listOrders(): Promise<OrderRecord[]> {
    const supabase = getSupabaseServerClient();
    const { data: orders, error } = await supabase.from("orders").select().order("created_at", { ascending: false });
    if (error) throw new Error(`Failed to list orders: ${error.message}`);
    if (!orders?.length) return [];

    const orderIds = orders.map((o) => o.id);
    const addressIds = orders.map((o) => o.shipping_address_id);

    const [{ data: items, error: itemsError }, { data: addresses, error: addressesError }] = await Promise.all([
      supabase.from("order_items").select().in("order_id", orderIds),
      supabase.from("shipping_addresses").select().in("id", addressIds),
    ]);
    if (itemsError) throw new Error(`Failed to list order items: ${itemsError.message}`);
    if (addressesError) throw new Error(`Failed to list shipping addresses: ${addressesError.message}`);

    return orders.map((order) => ({
      ...order,
      items: (items ?? []).filter((i) => i.order_id === order.id),
      shipping_address: (addresses ?? []).find((a) => a.id === order.shipping_address_id) as ShippingAddressRow,
    }));
  },

  async updateOrderStatus(orderId: string, status: OrderStatus): Promise<OrderRow> {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase.from("orders").update({ status }).eq("id", orderId).select().single();
    if (error) throw new Error(`Failed to update order status: ${error.message}`);
    return data;
  },

  async hydrateOrder(order: OrderRow): Promise<OrderRecord> {
    const supabase = getSupabaseServerClient();
    const [{ data: items, error: itemsError }, { data: address, error: addressError }] = await Promise.all([
      supabase.from("order_items").select().eq("order_id", order.id),
      supabase.from("shipping_addresses").select().eq("id", order.shipping_address_id).single(),
    ]);
    if (itemsError) throw new Error(`Failed to fetch order items: ${itemsError.message}`);
    if (addressError) throw new Error(`Failed to fetch shipping address: ${addressError.message}`);
    return { ...order, items: items ?? [], shipping_address: address };
  },
};
