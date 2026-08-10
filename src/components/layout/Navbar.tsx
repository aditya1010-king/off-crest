"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Search, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { MobileMenu } from "./MobileMenu";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { itemCount } = useCart();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change.
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop");
    setSearchOpen(false);
    setQuery("");
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(10,10,12,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(243,240,232,0.1)" : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="font-display text-2xl md:text-3xl tracking-wide text-paper">
            OFF<span className="text-crest-red">CREST</span>
          </Link>

          <nav className="hidden md:flex items-center gap-9 font-mono text-xs uppercase tracking-widest">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="relative py-1 opacity-85 hover:opacity-100 transition-opacity group"
                aria-current={pathname === l.href ? "page" : undefined}
              >
                {l.label}
                <span
                  className="absolute -bottom-1 left-0 h-[2px] bg-crest-red transition-all duration-300"
                  style={{ width: pathname === l.href ? "100%" : "0%" }}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4 md:gap-5">
            <button
              onClick={() => setSearchOpen((s) => !s)}
              className="opacity-85 hover:opacity-100 transition-opacity p-2.5 -m-2.5"
              aria-label="Search products"
              aria-expanded={searchOpen}
            >
              {searchOpen ? <X size={19} /> : <Search size={19} />}
            </button>
            <Link href="/cart" className="relative opacity-85 hover:opacity-100 transition-opacity p-2.5 -m-2.5" aria-label={`Cart, ${itemCount} items`}>
              <ShoppingBag size={19} />
              {itemCount > 0 && (
                <span className="font-mono absolute top-0.5 right-0.5 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold bg-crest-red text-paper">
                  {itemCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-charcoal-light bg-ink/95 backdrop-blur-md">
            <form onSubmit={submitSearch} className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex gap-3">
              <input
                autoFocus
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search hoodies, jackets, tees…"
                className="flex-1 bg-transparent border-b-2 border-paper-dim focus:border-crest-red outline-none py-2 font-mono text-sm"
              />
              <button type="submit" className="font-mono text-xs uppercase tracking-widest font-bold text-crest-red">
                Search
              </button>
            </form>
          </div>
        )}
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} links={LINKS} />
    </>
  );
}
