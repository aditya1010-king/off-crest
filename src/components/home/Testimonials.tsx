import { Star } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const TESTIMONIALS = [
  { name: "Om D.", rating: 5, text: "The Vigilante hoodie is insanely well made. Feels premium and the print quality is unreal." },
  { name: "Shradhha K.", rating: 5, text: "OFF CREST gets it — comic energy without looking like a costume." },
  { name: "Tejas P.", rating: 5, text: "Ordered the racer jacket for a drop and it sold out fast. Glad I caught it, fit is perfect." },
  { name: "Aradhay K.", rating: 4, text: "Fast shipping, packaging alone felt like unboxing a collectible. Sizing runs true." },
  { name: "Aditya K.", rating: 5, text: "Best streetwear brand I've found this year. The halftone details are so clean in person." },
];

export function Testimonials() {
  const list = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-ink">
      <div className="max-w-7xl mx-auto px-5 md:px-8 mb-10">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.3em] uppercase mb-2 text-crest-red">Word On The Street</p>
          <h2 className="font-display text-4xl md:text-5xl leading-none text-paper">Riders &amp; Readers Approve</h2>
        </Reveal>
      </div>
      <div className="flex w-max motion-safe:animate-[testimonial-marquee_36s_linear_infinite] hover:[animation-play-state:paused] px-5 md:px-8">
        {list.map((r, i) => (
          <div key={i} className="w-[280px] md:w-[360px] mx-3 p-6 rounded-md flex-shrink-0 bg-charcoal border border-charcoal-light">
            <div className="flex gap-1 mb-3" aria-label={`${r.rating} out of 5 stars`}>
              {[...Array(5)].map((_, s) => (
                <Star key={s} size={14} fill={s < r.rating ? "#FFC93C" : "none"} color="#FFC93C" />
              ))}
            </div>
            <p className="text-sm opacity-80 leading-relaxed mb-4">&ldquo;{r.text}&rdquo;</p>
            <p className="font-mono text-xs uppercase tracking-widest opacity-50">{r.name}</p>
          </div>
        ))}
      </div>
      <style>{`@keyframes testimonial-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </section>
  );
}
