"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

// Original OFF CREST "Crest Shield" emblem - a hexagonal crest badge with an
// arachnid silhouette inside, designed in-house for this brand. Not based on
// or derived from any third-party logo or character.
function CrestEmblem({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 140 150" className={className} style={style} aria-hidden="true">
      <defs>
        <pattern id="crest-dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.9" fill="currentColor" />
        </pattern>
      </defs>
      <polygon points="70,0 130,35 130,105 70,140 10,105 10,35" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="70" cy="70" r="55" fill="url(#crest-dots)" opacity="0.5" />
      <ellipse cx="70" cy="78" rx="22" ry="30" fill="currentColor" />
      <ellipse cx="70" cy="46" rx="14" ry="16" fill="currentColor" />
      <polygon points="48,55 8,30 4,20" fill="currentColor" />
      <polygon points="48,68 4,60 -2,52" fill="currentColor" />
      <polygon points="48,82 6,92 0,102" fill="currentColor" />
      <polygon points="92,55 132,30 136,20" fill="currentColor" />
      <polygon points="92,68 136,60 142,52" fill="currentColor" />
      <polygon points="92,82 134,92 140,102" fill="currentColor" />
    </svg>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const reduce = useReducedMotion();

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setMouse({ x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 });
  }, []);

  const px = reduce ? 0 : mouse.x;
  const py = reduce ? 0 : mouse.y;

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMove}
      className="relative w-full h-[100svh] min-h-[600px] flex items-center overflow-hidden"
      style={{ background: "radial-gradient(ellipse 90% 70% at 50% 30%, #221F24 0%, #0A0A0C 65%)" }}
    >
      {/* halftone burst backdrop */}
      <div
        className="absolute -top-1/4 right-[-10%] w-[900px] h-[900px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, #E31E24 0%, transparent 60%)",
          opacity: 0.45,
          maskImage: "radial-gradient(ellipse at center, black 0%, transparent 75%)",
          transform: `translate(${px * 14}px, ${py * 14}px)`,
        }}
      />
      <div className="absolute inset-0 halftone-red opacity-[0.06] pointer-events-none" />

      {/* speed lines */}
      <div className="absolute inset-y-0 left-0 w-full pointer-events-none overflow-hidden opacity-30" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: `${10 + i * 14}%`,
              left: 0,
              height: "3px",
              width: `${40 + i * 6}%`,
              background: `linear-gradient(90deg, transparent, ${i % 2 ? "#E31E24" : "#2E67F8"}, transparent)`,
              transform: `translateX(${px * (10 + i * 3)}px)`,
            }}
          />
        ))}
      </div>

      {/* floating particles */}
      {!reduce &&
        [...Array(12)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 4 + (i % 3) * 3,
              height: 4 + (i % 3) * 3,
              top: `${(i * 37) % 90}%`,
              left: `${(i * 61) % 92}%`,
              background: i % 3 === 0 ? "#E31E24" : i % 3 === 1 ? "#FFC93C" : "#2E67F8",
            }}
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
          />
        ))}

      {/* crest emblem */}
      <motion.div
        className="absolute bottom-0 right-[-2%] md:right-[6%] pointer-events-none text-paper"
        style={{ transform: `translate(${px * -10}px, ${py * -6}px)` }}
        animate={reduce ? {} : { y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <CrestEmblem className="w-[220px] h-auto md:hidden" style={{ opacity: 0.16 }} />
        <CrestEmblem className="hidden md:block md:w-[380px] lg:w-[440px] h-auto" style={{ opacity: 0.15 }} />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full">
        <motion.div
          className="max-w-3xl"
          style={{ transform: `translate(${px * -6}px, ${py * -4}px)` }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
        >
          <div className="flex items-center gap-2 mb-6">
            <motion.span
              className="w-2 h-2 rounded-full bg-crest-red"
              animate={reduce ? {} : { opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="font-mono text-xs tracking-[0.3em] uppercase opacity-80">
              First Drop &middot; Comic &times; Performance
            </span>
          </div>

          <h1 className="font-display leading-[0.92] text-[15vw] sm:text-7xl md:text-8xl lg:text-[7.5rem] text-paper">
            OFF <span className="text-crest-red" style={{ textShadow: "0 0 40px rgba(227,30,36,0.55)" }}>CREST</span>
          </h1>
          <p className="font-display text-2xl sm:text-4xl md:text-5xl mt-3 leading-tight">
            Wear Your{" "}
            <span className="relative inline-block">
              Fandom.
              <span
                className="absolute left-0 right-0 -bottom-1.5 h-2 bg-crest-red"
                style={{ clipPath: "polygon(0 40%,100% 0,100% 60%,0 100%)" }}
              />
            </span>
            <br className="hidden sm:block" /> Own Your Style.
          </p>

          <p className="mt-6 max-w-md text-sm md:text-base opacity-65">
            Original comic-inspired streetwear built for the fast lane. Bold graphics, premium fabrics, drop after
            drop.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <LinkButton href="/shop" variant="primary" size="lg">
              Shop Now <ArrowRight size={16} />
            </LinkButton>
            <LinkButton href="/shop?collection=Comic" variant="outline" size="lg">
              Explore Collection
            </LinkButton>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-2 opacity-50 hidden sm:flex" aria-hidden="true">
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-paper to-transparent" />
      </div>
    </section>
  );
}
