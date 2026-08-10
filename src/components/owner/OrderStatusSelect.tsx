"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import type { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUSES: OrderStatus[] = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"];

const STATUS_COLORS: Record<OrderStatus, string> = {
  pending: "border-yellow text-yellow",
  confirmed: "border-blue text-blue",
  processing: "border-blue text-blue",
  shipped: "border-crest-red text-crest-red",
  delivered: "border-green-500 text-green-500",
  cancelled: "border-paper-dim text-paper-dim",
};

export function OrderStatusSelect({
  orderId,
  status,
  onUpdate,
}: {
  orderId: string;
  status: OrderStatus;
  onUpdate: (orderId: string, status: OrderStatus) => Promise<void>;
}) {
  const [isPending, startTransition] = useTransition();
  const [optimisticStatus, setOptimisticStatus] = useState(status);

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value as OrderStatus;
    setOptimisticStatus(next);
    startTransition(() => {
      onUpdate(orderId, next);
    });
  }

  return (
    <div className="relative inline-flex items-center gap-2">
      <select
        value={optimisticStatus}
        onChange={handleChange}
        disabled={isPending}
        aria-label={`Update status for order ${orderId}`}
        className={cn(
          "font-mono text-xs uppercase tracking-wider rounded-full border-2 bg-transparent px-3 py-2 pr-7 outline-none appearance-none cursor-pointer disabled:opacity-50",
          STATUS_COLORS[optimisticStatus]
        )}
      >
        {STATUSES.map((s) => (
          <option key={s} value={s} className="bg-charcoal text-paper">
            {s}
          </option>
        ))}
      </select>
      {isPending && <Loader2 size={14} className="animate-spin absolute right-2 pointer-events-none" />}
    </div>
  );
}
