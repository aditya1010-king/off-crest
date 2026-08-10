import Image from "next/image";
import Link from "next/link";
import { Gauge } from "lucide-react";
import type { Product, ProductCollection } from "@/lib/types";
import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

/** Generic decorative spider silhouette - deliberately plain/rounded, not a
 *  redrawn version of any trademarked spider emblem. */
function SpiderIcon({ size = 130, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
      <ellipse cx="50" cy="58" rx="14" ry="18" fill="currentColor" />
      <circle cx="50" cy="34" r="10" fill="currentColor" />
      {/* legs - short, evenly curved, symmetric */}
      <path d="M40 46 L18 34 M40 52 L14 52 M40 60 L16 70 M40 68 L22 84" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M60 46 L82 34 M60 52 L86 52 M60 60 L84 70 M60 68 L78 84" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function CollectionSplit({
  reverse,
  tag,
  title,
  desc,
  products,
  collection,
  accent,
  heroImage,
}: {
  reverse?: boolean;
  tag: string;
  title: string;
  desc: string;
  products: Product[];
  collection: ProductCollection;
  accent: "red" | "blue";
  /** Optional hero photo path (e.g. "/images/collections/comic-hero.jpg").
   *  Leave unset to keep the gradient + icon placeholder. */
  heroImage?: string;
}) {
  const accentClass = accent === "red" ? "text-crest-red" : "text-blue";
  const bgClass = accent === "red" ? "bg-crest-red" : "bg-blue";
  const textClass = accent === "red" ? "text-paper" : "text-paper";

  return (
    <section className="relative py-16 md:py-24 px-5 md:px-8 overflow-hidden bg-charcoal">
      <div className="absolute inset-0 halftone-red opacity-[0.05] pointer-events-none" />
      <div className={`relative max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-12 items-center`}>
        <div className={reverse ? "md:order-2" : ""}>
          <Reveal>
            <div
              className={`relative aspect-square rounded-md overflow-hidden card-panel flex items-center justify-center ${
                accent === "red" ? "bg-gradient-to-br from-crest-red to-ink" : "bg-gradient-to-br from-blue to-ink"
              }`}
            >
              {heroImage ? (
                <Image
                  src={heroImage}
                  alt={title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  priority={false}
                />
              ) : (
                <>
                  <div className="absolute inset-0 halftone opacity-10" />
                  {collection === "Comic" ? (
                    <SpiderIcon size={130} className="text-paper opacity-85" />
                  ) : (
                    <Gauge size={130} strokeWidth={1} className="text-paper opacity-85" />
                  )}
                </>
              )}
            </div>
          </Reveal>
        </div>

        <div className={reverse ? "md:order-1" : ""}>
          <Reveal>
            <p className={`font-mono text-xs tracking-[0.3em] uppercase mb-3 ${accentClass}`}>{tag}</p>
            <h2 className="font-display text-4xl md:text-6xl leading-none mb-5 text-paper">{title}</h2>
            <p className="opacity-65 max-w-md mb-8 text-sm md:text-base">{desc}</p>
          </Reveal>
          <div className="grid grid-cols-3 gap-4 mb-8">
            {products.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.1}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <Reveal>
            <Link
              href={`/shop?collection=${collection}`}
              className={`inline-flex items-center font-mono text-sm font-bold uppercase tracking-wider px-7 py-4 rounded-sm shadow-panel ${bgClass} ${textClass}`}
            >
              Shop {collection} Collection
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}