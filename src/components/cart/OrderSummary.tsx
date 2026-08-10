import { formatPrice } from "@/lib/utils";

export function OrderSummary({
  subtotal,
  shipping,
  total,
  itemCount,
  children,
}: {
  subtotal: number;
  shipping: number;
  total: number;
  itemCount: number;
  children?: React.ReactNode;
}) {
  return (
    <div className="bg-charcoal border-2 border-charcoal-light rounded-md p-6 md:p-7 h-fit">
      <h2 className="font-display text-2xl mb-5">Order Summary</h2>
      <dl className="flex flex-col gap-3 font-mono text-sm mb-5">
        <div className="flex justify-between">
          <dt className="opacity-65">Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="opacity-65">Shipping</dt>
          <dd>{formatPrice(shipping)}</dd>
        </div>
      </dl>
      <div className="flex justify-between items-center pt-4 border-t border-charcoal-light mb-6">
        <span className="font-mono text-sm uppercase tracking-wider">Total</span>
        <span className="font-display text-2xl text-crest-red">{formatPrice(total)}</span>
      </div>
      {children}
    </div>
  );
}
