import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

export function RelatedProducts({ products }: { products: Product[] }) {
  if (!products.length) return null;
  return (
    <section className="mt-20 pt-14 border-t border-charcoal-light">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.3em] uppercase mb-2 text-crest-red">You Might Also Like</p>
        <h2 className="font-display text-3xl md:text-4xl leading-none mb-8">Complete The Look</h2>
      </Reveal>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-7">
        {products.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
