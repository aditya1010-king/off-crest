import type { Metadata } from "next";
import { PackageSearch } from "lucide-react";
import { orderService } from "@/lib/services/orderService";
import { OrderCard } from "@/components/owner/OrderCard";
import { OwnerLogoutButton } from "@/components/owner/OwnerLogoutButton";

export const metadata: Metadata = { title: "Orders — Owner Dashboard" };

// Always fetch fresh - order data changes constantly and this page is
// never meant to be statically cached or prerendered.
export const dynamic = "force-dynamic";

export default async function OwnerOrdersPage() {
  const orders = await orderService.listOrders();

  return (
    <main className="min-h-screen px-5 md:px-8 py-10 md:py-14 bg-ink">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] uppercase mb-2 text-crest-red">Owner Dashboard</p>
            <h1 className="font-display text-4xl md:text-5xl leading-none">Orders</h1>
          </div>
          <OwnerLogoutButton />
        </div>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-24 rounded-md bg-charcoal border-2 border-charcoal-light">
            <PackageSearch size={40} strokeWidth={1.2} className="opacity-40 mb-4" />
            <h2 className="font-display text-xl mb-2">No orders yet</h2>
            <p className="opacity-60 text-sm max-w-sm">
              Orders placed through checkout will show up here as soon as customers start buying.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
