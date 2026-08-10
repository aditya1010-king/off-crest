"use client";

import { useMemo, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Product, ProductCategory, ProductCollection, ProductBadge } from "@/lib/types";
import { ProductCard } from "@/components/shop/ProductCard";
import { ShopFilters, type SortOption } from "@/components/shop/ShopFilters";
import { EmptyState } from "@/components/shop/EmptyState";
import { Reveal } from "@/components/ui/Reveal";

export function ShopPageClient({ allProducts }: { allProducts: Product[] }) {
  const router = useRouter();
  const params = useSearchParams();

  const categories = useMemo(
    () => Array.from(new Set(allProducts.map((p) => p.category))) as ProductCategory[],
    [allProducts]
  );
  const collections = useMemo(
    () => Array.from(new Set(allProducts.map((p) => p.collection))) as ProductCollection[],
    [allProducts]
  );

  const [query, setQuery] = useState(params.get("q") ?? "");
  const [activeCategories, setActiveCategories] = useState<ProductCategory[]>([]);
  const [activeCollections, setActiveCollections] = useState<ProductCollection[]>(
    (params.get("collection")?.split(",").filter(Boolean) as ProductCollection[]) ?? []
  );
  const [sort, setSort] = useState<SortOption>((params.get("sort") as SortOption) || "featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const badgeFilter = params.get("badge") as ProductBadge | null;

  // Keep the URL shareable/bookmarkable without a full navigation.
  useEffect(() => {
    const next = new URLSearchParams();
    if (query) next.set("q", query);
    if (activeCollections.length) next.set("collection", activeCollections.join(","));
    if (sort !== "featured") next.set("sort", sort);
    const qs = next.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, activeCollections, sort]);

  function toggleCategory(c: ProductCategory) {
    setActiveCategories((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  }
  function toggleCollection(c: ProductCollection) {
    setActiveCollections((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  }
  function clearAll() {
    setQuery("");
    setActiveCategories([]);
    setActiveCollections([]);
    setSort("featured");
  }

  const filtered = useMemo(() => {
    let list = [...allProducts];

    if (badgeFilter) list = list.filter((p) => p.badge === badgeFilter);

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    if (activeCategories.length) list = list.filter((p) => activeCategories.includes(p.category));
    if (activeCollections.length) list = list.filter((p) => activeCollections.includes(p.collection));

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list.sort((a, b) => (b.badge === "NEW" ? 1 : 0) - (a.badge === "NEW" ? 1 : 0));
        break;
      case "bestseller":
        list.sort((a, b) => {
          const score = (p: Product) => (p.badge === "HOT" || p.badge === "BESTSELLER" ? 1 : 0);
          return score(b) - score(a);
        });
        break;
      default:
        list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return list;
  }, [allProducts, query, activeCategories, activeCollections, sort, badgeFilter]);

  return (
    <main id="main-content" className="pt-24 md:pt-28 pb-24 px-5 md:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <Reveal className="mb-10">
          <p className="font-mono text-xs tracking-[0.3em] uppercase mb-2 text-crest-red">Full Catalog</p>
          <h1 className="font-display text-5xl md:text-6xl leading-none">Shop All</h1>
        </Reveal>

        <ShopFilters
          query={query}
          onQueryChange={setQuery}
          categories={categories}
          activeCategories={activeCategories}
          onToggleCategory={toggleCategory}
          collections={collections}
          activeCollections={activeCollections}
          onToggleCollection={toggleCollection}
          sort={sort}
          onSortChange={setSort}
          onClearAll={clearAll}
          resultCount={filtered.length}
          mobileOpen={mobileFiltersOpen}
          onMobileToggle={() => setMobileFiltersOpen((o) => !o)}
        />

        {filtered.length === 0 ? (
          <EmptyState onClear={clearAll} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={Math.min(i, 8) * 0.05}>
                <ProductCard product={p} priority={i < 4} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
