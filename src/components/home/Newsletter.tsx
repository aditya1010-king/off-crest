"use client";

import { useState } from "react";
import { Check, Mail } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!isValid) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setSent(true);
  }

  return (
    <section className="relative py-20 md:py-24 px-5 md:px-8 overflow-hidden bg-crest-red">
      <div className="absolute inset-0 halftone opacity-[0.08] pointer-events-none" />
      <Reveal className="relative max-w-2xl mx-auto text-center">
        <h2 className="font-display text-4xl md:text-6xl leading-none mb-4 text-ink">Never Miss A Drop</h2>
        <p className="mb-8 opacity-80 text-sm md:text-base text-ink">
          Get first access to new releases, comic collabs, and members-only pricing.
        </p>
        {sent ? (
          <div className="flex items-center justify-center gap-2 font-mono text-sm font-bold uppercase text-ink" role="status">
            <Check size={18} /> You&apos;re on the list!
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="flex-1 text-left">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                aria-invalid={!!error}
                aria-describedby={error ? "newsletter-error" : undefined}
                className="font-mono w-full px-5 py-4 rounded-sm outline-none text-sm bg-ink text-paper border-2 border-ink"
              />
              {error && (
                <p id="newsletter-error" className="text-ink text-xs font-mono mt-1.5">
                  {error}
                </p>
              )}
            </div>
            <button
              type="submit"
              className="font-mono text-sm font-bold uppercase tracking-wider px-7 py-4 rounded-sm flex items-center justify-center gap-2 bg-ink text-paper h-fit"
            >
              <Mail size={16} /> Sign Up
            </button>
          </form>
        )}
      </Reveal>
    </section>
  );
}
