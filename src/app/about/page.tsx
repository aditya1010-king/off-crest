import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Zap, ShieldCheck, Users, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About — OFF CREST",
  description: "The story, mission, and vision behind OFF CREST — premium pop-culture streetwear.",
};

const VALUES = [
  {
    Icon: Sparkles,
    title: "Original Artwork",
    desc: "Every graphic is designed in-house. No licensed characters, no knockoffs — just an original OFF CREST universe.",
  },
  {
    Icon: ShieldCheck,
    title: "Premium Construction",
    desc: "Heavyweight cotton, reinforced seams, and prints built to survive hundreds of washes without cracking.",
  },
  {
    Icon: Zap,
    title: "Drop Culture",
    desc: "Small, frequent releases instead of mass production. When it's gone, it's gone — that's the point.",
  },
  {
    Icon: Users,
    title: "Built With The Community",
    desc: "Designs shaped by the people who wear them — comic readers, car people, and everyone in between.",
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="pt-24 md:pt-28 pb-24 min-h-screen">
      {/* Intro */}
      <section className="px-5 md:px-8 mb-20 md:mb-28">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.3em] uppercase mb-4 text-crest-red">Our Story</p>
            <h1 className="font-display text-5xl md:text-7xl leading-none mb-6">
              Built At The Intersection Of <span className="text-crest-red">Ink</span> And{" "}
              <span className="text-blue">Horsepower</span>
            </h1>
            <p className="opacity-70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              OFF CREST started with a simple frustration: streetwear inspired by comics and car culture either
              copied existing IP or played it too safe to feel exciting. We wanted something original — bold panel
              lines, halftone texture, and racing-inspired cuts, built for people who live loud.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="px-5 md:px-8 mb-20 md:mb-28">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          <Reveal className="relative overflow-hidden rounded-md card-panel p-8 md:p-10 bg-gradient-to-br from-crest-red to-ink">
            <div className="absolute inset-0 halftone opacity-10" />
            <p className="font-mono text-xs uppercase tracking-widest opacity-80 mb-3 relative">Mission</p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight mb-4 relative">
              Give pop-culture fans premium streetwear they can actually own.
            </h2>
            <p className="opacity-85 text-sm leading-relaxed relative">
              No licensing gray areas, no fast-fashion shortcuts. Just original design and construction quality
              that respects both the craft and the customer.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="relative overflow-hidden rounded-md card-panel p-8 md:p-10 bg-gradient-to-br from-blue to-ink">
            <div className="absolute inset-0 halftone opacity-10" />
            <p className="font-mono text-xs uppercase tracking-widest opacity-80 mb-3 relative">Vision</p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight mb-4 relative">
              Become the original universe streetwear brands get compared to.
            </h2>
            <p className="opacity-85 text-sm leading-relaxed relative">
              Every drop expands the same visual world — new characters, new machines, same DNA. Wear the story as
              it grows.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="px-5 md:px-8 mb-20 md:mb-28">
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-10 text-center">
            <p className="font-mono text-xs tracking-[0.3em] uppercase mb-2 text-crest-red">What We Stand For</p>
            <h2 className="font-display text-4xl md:text-5xl leading-none">Premium Streetwear, No Shortcuts</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full p-6 rounded-md bg-charcoal border-2 border-charcoal-light">
                  <v.Icon size={28} className="text-crest-red mb-4" strokeWidth={1.5} />
                  <h3 className="font-display text-xl mb-2">{v.title}</h3>
                  <p className="text-sm opacity-65 leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 md:px-8">
        <Reveal className="max-w-4xl mx-auto text-center rounded-md p-10 md:p-14 bg-crest-red">
          <h2 className="font-display text-3xl md:text-5xl leading-none mb-4 text-ink">Ready To Wear The Story?</h2>
          <p className="text-ink opacity-80 mb-8 max-w-xl mx-auto text-sm md:text-base">
            Shop the Phase 1 launch collection — comic-inspired and performance-car streetwear, live now.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-wider px-8 py-4 rounded-sm bg-ink text-paper"
          >
            Shop The Collection <ArrowRight size={16} />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
