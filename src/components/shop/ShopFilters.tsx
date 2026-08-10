"use client";

import { SlidersHorizontal, X, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductCategory, ProductCollection } from "@/lib/types";

export type SortOption = "featured" | "price-asc" | "price-desc" | "newest" | "bestseller";

const SORT_LABELS: Record<SortOption, string> = {
  featured: "Featured",
  newest: "Newest",
  bestseller: "Best Sellers",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
};

interface ShopFiltersProps {
  query: string;
  onQueryChange: (v: string) => void;
  categories: ProductCategory[];
  activeCategories: ProductCategory[];
  onToggleCategory: (c: ProductCategory) => void;
  collections: ProductCollection[];
  activeCollections: ProductCollection[];
  onToggleCollection: (c: ProductCollection) => void;
  sort: SortOption;
  onSortChange: (s: SortOption) => void;
  onClearAll: () => void;
  resultCount: number;
  mobileOpen: boolean;
  onMobileToggle: () => void;
}

export function ShopFilters({
  query,
  onQueryChange,
  categories,
  activeCategories,
  onToggleCategory,
  collections,
  activeCollections,
  onToggleCollection,
  sort,
  onSortChange,
  onClearAll,
  resultCount,
  mobileOpen,
  onMobileToggle,
}: ShopFiltersProps) {
  const hasActiveFilters = activeCategories.length > 0 || activeCollections.length > 0 || query.length > 0;

  return (
    <div className="mb-8">
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" aria-hidden="true" />
          <label htmlFor="shop-search" className="sr-only">
            Search products
          </label>
          <input
            id="shop-search"
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search hoodies, jackets, tees…"
            className="w-full bg-charcoal border-2 border-charcoal-light focus:border-crest-red outline-none rounded-sm py-3 pl-11 pr-4 text-sm font-mono"
          />
        </div>

        <button
          onClick={onMobileToggle}
          className="sm:hidden flex items-center justify-center gap-2 font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-sm border-2 border-paper-dim"
          aria-expanded={mobileOpen}
          aria-controls="shop-filter-panel"
        >
          <SlidersHorizontal size={15} /> Filters {hasActiveFilters && `(${activeCategories.length + activeCollections.length})`}
        </button>

        <label className="hidden sm:flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
          <span className="opacity-60">Sort</span>
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="bg-charcoal border-2 border-charcoal-light rounded-sm py-3 px-3 text-xs outline-none focus:border-crest-red"
          >
            {Object.entries(SORT_LABELS).map(([val, label]) => (
              <option key={val} value={val}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div id="shop-filter-panel" className={cn("flex-col gap-4 sm:flex", mobileOpen ? "flex" : "hidden")}>
        <div className="flex flex-wrap gap-2 items-center">
          <span className="font-mono text-[11px] uppercase tracking-widest opacity-50 mr-1">Category</span>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => onToggleCategory(c)}
              aria-pressed={activeCategories.includes(c)}
              className={cn(
                "font-mono text-xs px-3.5 py-1.5 rounded-full border-2 transition-colors",
                activeCategories.includes(c)
                  ? "bg-crest-red border-crest-red text-paper"
                  : "border-charcoal-light text-paper opacity-75 hover:opacity-100"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <span className="font-mono text-[11px] uppercase tracking-widest opacity-50 mr-1">Collection</span>
          {collections.map((c) => (
            <button
              key={c}
              onClick={() => onToggleCollection(c)}
              aria-pressed={activeCollections.includes(c)}
              className={cn(
                "font-mono text-xs px-3.5 py-1.5 rounded-full border-2 transition-colors",
                activeCollections.includes(c)
                  ? "bg-blue border-blue text-paper"
                  : "border-charcoal-light text-paper opacity-75 hover:opacity-100"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <label className="sm:hidden flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
          <span className="opacity-60">Sort</span>
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="flex-1 bg-charcoal border-2 border-charcoal-light rounded-sm py-3 px-3 text-xs outline-none focus:border-crest-red"
          >
            {Object.entries(SORT_LABELS).map(([val, label]) => (
              <option key={val} value={val}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex items-center justify-between mt-5 pt-5 border-t border-charcoal-light">
        <p className="font-mono text-xs opacity-50 uppercase tracking-widest">
          {resultCount} {resultCount === 1 ? "product" : "products"}
        </p>
        {hasActiveFilters && (
          <button
            onClick={onClearAll}
            className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-crest-red"
          >
            <X size={13} /> Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
