import { type ClassValue, clsx } from "clsx";

/** Merge conditional class names. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** Format a number as INR currency, e.g. 399 -> "₹399" (or "₹399.50" if not whole). */
export function formatPrice(amount: number): string {
  const isWhole = Number.isInteger(amount);
  return `₹${amount.toFixed(isWhole ? 0 : 2)}`;
}

/** Generate a human-friendly order number, e.g. OC-2H9K4T. */
export function generateOrderNumber(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return `OC-${code}`;
}
