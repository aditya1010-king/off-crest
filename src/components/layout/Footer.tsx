import Link from "next/link";
import { Instagram, Twitter, Youtube, Mail } from "lucide-react";

const COLUMNS: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "New Arrivals", href: "/shop?sort=newest" },
      { label: "Best Sellers", href: "/shop?sort=bestseller" },
      { label: "Comic Collection", href: "/shop?collection=Comic" },
      { label: "Car Collection", href: "/shop?collection=Cars" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About OFF CREST", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative pt-16 md:pt-20 pb-8 px-5 md:px-8 bg-ink border-t border-charcoal-light">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr] gap-12 mb-14">
          <div>
            <Link href="/" className="font-display text-3xl mb-4 inline-block text-paper">
              OFF<span className="text-crest-red">CREST</span>
            </Link>
            <p className="opacity-55 text-sm max-w-xs mb-6">
              Premium pop-culture streetwear. Comic-inspired graphics, performance-grade fabrics, original drops only.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                { Icon: Twitter, href: "https://twitter.com", label: "Twitter" },
                { Icon: Youtube, href: "https://youtube.com", label: "YouTube" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center border-2 border-charcoal-light hover:border-paper transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((c) => (
            <div key={c.heading}>
              <h4 className="font-mono text-xs uppercase tracking-widest mb-4 opacity-50">{c.heading}</h4>
              <ul className="flex flex-col gap-3 text-sm">
                {c.links.map((it) => (
                  <li key={it.label}>
                    <Link href={it.href} className="opacity-75 hover:opacity-100 transition-opacity">
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 font-mono text-xs opacity-40 pt-6 border-t border-charcoal-light">
          <p>&copy; {new Date().getFullYear()} OFF CREST. All rights reserved.</p>
          <a href="mailto:hello@offcrest.com" className="flex items-center gap-1.5 hover:opacity-100">
            <Mail size={12} /> offcrestwear@gmail.com
          </a>
        </div>
        <p className="text-center font-mono text-[11px] opacity-30 pt-4">
          Project by Aditya Kakulte
        </p>
        </div>
    </footer>
  );
}

