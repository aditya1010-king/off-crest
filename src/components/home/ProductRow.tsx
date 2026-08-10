import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  viewAllHref,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  viewAllHref: string;
}) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-10">
      <div>
        <p className="font-mono text-xs tracking-[0.3em] uppercase mb-2 text-crest-red">{eyebrow}</p>
        <h2 className="font-display text-4xl md:text-5xl leading-none text-paper">{title}</h2>
        {subtitle && <p className="mt-3 max-w-md opacity-60 text-sm">{subtitle}</p>}
      </div>
      <Link
        href={viewAllHref}
        className="hidden md:inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-sm border-2 border-paper text-paper hover:bg-paper hover:text-ink transition-colors"
      >
        View All <ArrowRight size={15} />
      </Link>
    </Reveal>
  );
}

export function ProductRow({
  eyebrow,
  title,
  subtitle,
  products,
  viewAllHref,
  bg = "bg-ink",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllHref: string;
  bg?: string;
}) {
  return (
    <section className={`relative py-16 md:py-24 px-5 md:px-8 ${bg}`}>
      <div className="max-w-7xl mx-auto">
        <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} viewAllHref={viewAllHref} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-7">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <ProductCard product={p} priority={i < 2} />
            </Reveal>
          ))}
        </div>
        <Link
          href={viewAllHref}
          className="mt-10 md:hidden inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-sm border-2 border-paper text-paper"
        >
          View All <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
