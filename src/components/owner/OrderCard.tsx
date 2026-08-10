import type { Order } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { OrderStatusSelect } from "./OrderStatusSelect";
import { updateOrderStatusAction } from "@/app/owner/actions";

export function OrderCard({ order }: { order: Order }) {
  const date = new Date(order.createdAt).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div className="rounded-md bg-charcoal border-2 border-charcoal-light p-5 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4 pb-4 border-b border-charcoal-light">
        <div>
          <p className="font-display text-xl leading-none mb-1">#{order.orderNumber}</p>
          <p className="font-mono text-xs opacity-50">{date}</p>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-sm ${
              order.paymentStatus === "paid"
                ? "bg-emerald-600/20 text-emerald-500"
                : order.paymentStatus === "failed"
                  ? "bg-crest-red/20 text-crest-red"
                  : "bg-charcoal-light text-white/50"
            }`}
          >
            {order.paymentStatus}
          </span>
          <OrderStatusSelect orderId={order.id} status={order.status} onUpdate={updateOrderStatusAction} />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest opacity-50 mb-2">Customer</p>
          <p className="text-sm font-medium">{order.customerName}</p>
          <p className="text-sm opacity-70">{order.shippingDetails.phone}</p>
          <p className="text-sm opacity-70">{order.shippingDetails.email}</p>
          <p className="text-sm opacity-70 mt-1">
            {order.shippingDetails.address}, {order.shippingDetails.city}, {order.shippingDetails.state}{" "}
            {order.shippingDetails.pincode}
          </p>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest opacity-50 mb-2">Items</p>
          <div className="flex flex-col gap-1.5">
            {order.items.map((item) => (
              <div key={`${item.productId}-${item.size}`} className="flex justify-between text-sm gap-3">
                <span className="opacity-80 truncate">
                  {item.name} <span className="opacity-50">({item.size} &times; {item.quantity})</span>
                </span>
                <span className="font-mono flex-shrink-0">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-charcoal-light font-mono text-sm">
        <span className="opacity-60 uppercase tracking-wider text-xs">Total</span>
        <span className="font-display text-xl text-crest-red">{formatPrice(order.total)}</span>
      </div>
    </div>
  );
}
