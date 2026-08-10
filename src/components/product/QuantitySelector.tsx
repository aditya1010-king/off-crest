"use client";

import { Minus, Plus } from "lucide-react";

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 10,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div className="inline-flex items-center border-2 border-charcoal-light rounded-sm" role="group" aria-label="Quantity">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="w-11 h-11 flex items-center justify-center disabled:opacity-30 hover:bg-charcoal-light transition-colors"
      >
        <Minus size={15} />
      </button>
      <span className="w-10 text-center font-mono text-sm" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="w-11 h-11 flex items-center justify-center disabled:opacity-30 hover:bg-charcoal-light transition-colors"
      >
        <Plus size={15} />
      </button>
    </div>
  );
}
