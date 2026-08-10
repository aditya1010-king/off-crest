"use client";

import { useEffect, useState } from "react";
import { Flame } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

// Blackout Series Vol. 01: 12:00 PM IST Aug 10, 2026 -> 12:00 PM IST Aug 11, 2026.
// Fixed for everyone - update this one line to change the window or run a new drop.
const DROP_END = new Date("2026-08-11T12:00:00+05:30").getTime();

function splitRemaining(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return { h: Math.floor(total / 3600), m: Math.floor((total % 3600) / 60), s: total % 60 };
}

export function LimitedDrop() {
  const [remaining, setRemaining] = useState({ h: 0, m: 0, s: 0 });
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    const tick = () => {
      const msLeft = DROP_END - Date.now();
      setRemaining(splitRemaining(msLeft));
      setEnded(msLeft <= 0);
    };
    tick();
    const iv = setInterval(tick, 1000);
    return () => clearInterval(iv);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      className="relative py-16 md:py-20 px-5 md:px-8 overflow-hidden"
      style={{ background: "repeating-linear-gradient(-45deg, #0d0c0e 0 22px, #151316 22px 44px)" }}
    >
      <div className="absolute inset-0 halftone opacity-[0.05] pointer-events-none" />
      <Reveal className="relative max-w-5xl mx-auto text-center">
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 font-mono text-xs uppercase tracking-widest font-bold bg-crest-red text-paper shadow-panel"
        >
          <Flame size={14} /> {ended ? "Drop Ended" : "Limited Drop Alert"}
        </div>
        <h2 className="font-display text-4xl sm:text-5xl md:text-7xl leading-none mb-4 text-paper">
          Blackout Series <span className="text-crest-red">Vol. 01</span>
        </h2>
        <p className="opacity-65 max-w-lg mx-auto mb-9 text-sm md:text-base">
          {ended
            ? "This drop has closed. What's left is what's left - check the shop for remaining stock."
            : "Limited run pieces. Once they're gone, they're gone. Comic-ink graphics meet track-ready construction."}
        </p>
        {!ended && (
          <div className="flex justify-center gap-3 md:gap-5 mb-10" role="timer" aria-live="polite">
            {[
              ["HRS", remaining.h],
              ["MIN", remaining.m],
              ["SEC", remaining.s],
            ].map(([label, val]) => (
              <div key={label as string} className="w-20 md:w-28 py-4 rounded-md bg-ink border-2 border-paper">
                <div className="font-display text-3xl md:text-5xl text-yellow">{pad(val as number)}</div>
                <div className="font-mono text-[10px] tracking-widest opacity-60 mt-1">{label}</div>
              </div>
            ))}
          </div>
        )}
        <Link
          href="/shop?badge=LIMITED"
          className="inline-flex font-mono text-sm font-bold uppercase tracking-wider px-9 py-4 rounded-sm bg-paper text-ink shadow-panel"
        >
          {ended ? "Shop What's Left" : "Cop The Drop"}
        </Link>
      </Reveal>
    </section>
  );
}