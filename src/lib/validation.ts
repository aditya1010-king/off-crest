import type { CartItem, ShippingDetails } from "@/lib/types";

export function isValidShippingDetails(value: unknown): value is ShippingDetails {
  if (!value || typeof value !== "object") return false;
  const requiredFields: (keyof ShippingDetails)[] = ["fullName", "phone", "email", "address", "city", "state", "pincode"];
  return requiredFields.every(
    (field) => typeof (value as Record<string, unknown>)[field] === "string" && (value as Record<string, unknown>)[field] !== ""
  );
}

export function isValidCartItems(value: unknown): value is CartItem[] {
  if (!Array.isArray(value) || value.length === 0) return false;
  return value.every((raw) => {
    const item = raw as Record<string, unknown>;
    return (
      item &&
      typeof item.productId === "string" &&
      typeof item.slug === "string" &&
      typeof item.name === "string" &&
      typeof item.price === "number" &&
      typeof item.size === "string" &&
      typeof item.quantity === "number" &&
      item.quantity > 0
    );
  });
}
