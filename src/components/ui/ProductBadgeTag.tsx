import type { ProductBadge } from "@/lib/types";

const COLORS: Record<ProductBadge, { bg: string; text: string }> = {
  NEW: { bg: "#2E67F8", text: "#F3F0E8" },
  HOT: { bg: "#E31E24", text: "#F3F0E8" },
  LIMITED: { bg: "#FFC93C", text: "#0A0A0C" },
  BESTSELLER: { bg: "#0A0A0C", text: "#F3F0E8" },
};

export function ProductBadgeTag({ badge }: { badge?: ProductBadge }) {
  if (!badge) return null;
  const c = COLORS[badge];
  return (
    <span
      className="font-mono absolute top-3 left-3 z-10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-sm border-2 border-ink"
      style={{ background: c.bg, color: c.text, boxShadow: "3px 3px 0 rgba(0,0,0,0.5)" }}
    >
      {badge}
    </span>
  );
}
