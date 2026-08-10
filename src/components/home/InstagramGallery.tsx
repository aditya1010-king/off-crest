import { Instagram, Shirt, Car, Zap, Flame, Gauge, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const POSTS = [
  { grad: ["#E31E24", "#7A0E12"], Icon: Shirt, likes: "2.4k" },
  { grad: ["#2E67F8", "#0B1E5C"], Icon: Car, likes: "1.8k" },
  { grad: ["#FFC93C", "#B87A00"], Icon: Zap, likes: "3.1k" },
  { grad: ["#18171B", "#3a373f"], Icon: Flame, likes: "980" },
  { grad: ["#E31E24", "#221F24"], Icon: Gauge, likes: "2.2k" },
  { grad: ["#2E67F8", "#221F24"], Icon: Sparkles, likes: "1.4k" },
] as const;

export function InstagramGallery() {
  return (
    <section className="relative py-16 md:py-24 px-5 md:px-8 bg-charcoal">
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] uppercase mb-2 text-crest-red">@OFFCREST</p>
            <h2 className="font-display text-4xl md:text-5xl leading-none text-paper">Join The Movement</h2>
          </div>
          <a
            href="https://www.instagram.com/offcrestwear"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-sm border-2 border-paper text-paper hover:bg-paper hover:text-ink transition-colors"
          >
            <Instagram size={15} /> Follow Us
          </a>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
          {POSTS.map((post, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <a
                href="https://www.instagram.com/offcrestwear"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square rounded-md overflow-hidden card-panel block"
                style={{ background: `linear-gradient(160deg, ${post.grad[0]}, ${post.grad[1]})` }}
              >
                <div className="absolute inset-0 halftone opacity-10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <post.Icon size={40} color="#F3F0E8" strokeWidth={1.4} style={{ opacity: 0.85 }} />
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-ink/75">
                  <Instagram size={20} />
                  <span className="font-mono text-xs">{post.likes} likes</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
