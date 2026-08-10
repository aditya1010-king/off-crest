/**
 * Hand-written to mirror supabase/migrations/0001_init.sql exactly.
 * Once the Supabase CLI is set up, this can be regenerated with:
 *   supabase gen types typescript --project-id <project-id> > src/lib/supabase/database.types.ts
 * Keeping it hand-written for now avoids requiring CLI/project access
 * just to get the app compiling.
 *
 * Shape (Tables/Views/Functions/Enums, Relationships: []) matches what
 * `supabase gen types` produces - the Supabase JS client's generics rely
 * on this exact structure to infer Row/Insert/Update types correctly.
 */

export type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
export type PaymentStatus = "unpaid" | "paid" | "failed";

export interface Database {
  public: {
    Tables: {
      shipping_addresses: {
        Row: {
          id: string;
          full_name: string;
          phone: string;
          email: string;
          address: string;
          city: string;
          state: string;
          pincode: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          phone: string;
          email: string;
          address: string;
          city: string;
          state: string;
          pincode: string;
          created_at?: string;
        };
        Update: Partial<{
          id: string;
          full_name: string;
          phone: string;
          email: string;
          address: string;
          city: string;
          state: string;
          pincode: string;
          created_at: string;
        }>;
        Relationships: [];
      };
      orders: {
        Row: {
          id: string;
          order_number: string;
          customer_name: string;
          shipping_address_id: string;
          subtotal: number;
          shipping: number;
          total: number;
          status: OrderStatus;
          payment_status: PaymentStatus;
          razorpay_order_id: string | null;
          razorpay_payment_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          order_number: string;
          customer_name: string;
          shipping_address_id: string;
          subtotal: number;
          shipping?: number;
          total: number;
          status?: OrderStatus;
          payment_status?: PaymentStatus;
          razorpay_order_id?: string | null;
          razorpay_payment_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{
          id: string;
          order_number: string;
          customer_name: string;
          shipping_address_id: string;
          subtotal: number;
          shipping: number;
          total: number;
          status: OrderStatus;
          payment_status: PaymentStatus;
          razorpay_order_id: string | null;
          razorpay_payment_id: string | null;
          created_at: string;
          updated_at: string;
        }>;
        Relationships: [
          {
            foreignKeyName: "orders_shipping_address_id_fkey";
            columns: ["shipping_address_id"];
            isOneToOne: false;
            referencedRelation: "shipping_addresses";
            referencedColumns: ["id"];
          }
        ];
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string;
          product_slug: string;
          product_name: string;
          product_image: string | null;
          size: string;
          quantity: number;
          price: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          product_id: string;
          product_slug: string;
          product_name: string;
          product_image?: string | null;
          size: string;
          quantity: number;
          price: number;
          created_at?: string;
        };
        Update: Partial<{
          id: string;
          order_id: string;
          product_id: string;
          product_slug: string;
          product_name: string;
          product_image: string | null;
          size: string;
          quantity: number;
          price: number;
          created_at: string;
        }>;
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey";
            columns: ["order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      order_status: OrderStatus;
      payment_status: PaymentStatus;
    };
    CompositeTypes: Record<string, never>;
  };
}
