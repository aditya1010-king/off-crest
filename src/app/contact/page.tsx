import type { Metadata } from "next";
import { Instagram, Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact — OFF CREST",
  description: "Get in touch with the OFF CREST team via Instagram, email, phone, or the contact form.",
};

const CHANNELS = [
  {
    Icon: Instagram,
    label: "Instagram",
    value: "@offcrest",
    href: "https://www.instagram.com/offcrestwear",
    external: true,
  },
  {
    Icon: Mail,
    label: "Email",
    value: "offcrestwear@gmail.com",
    href: "mailto:offcrestwear@gmail.com",
    external: false,
  },
  {
    Icon: Phone,
    label: "Phone",
    value: "+91 92842 55832",
    href: "tel:+919284255832",
    external: false,
  },
];

export default function ContactPage() {
  return (
    <main id="main-content" className="pt-24 md:pt-28 pb-24 px-5 md:px-8 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-14 max-w-2xl">
          <p className="font-mono text-xs tracking-[0.3em] uppercase mb-2 text-crest-red">Get In Touch</p>
          <h1 className="font-display text-5xl md:text-6xl leading-none mb-4">Let&apos;s Talk</h1>
          <p className="opacity-65 text-sm md:text-base">
            Questions about an order, a collab idea, or just want to say hi — reach us however&apos;s easiest.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10 md:gap-16">
          <div className="flex flex-col gap-4">
            {CHANNELS.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.08}>
                <a
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 p-5 rounded-md bg-charcoal border-2 border-charcoal-light hover:border-crest-red transition-colors group"
                >
                  <span className="w-12 h-12 rounded-full bg-ink flex items-center justify-center flex-shrink-0 group-hover:bg-crest-red transition-colors">
                    <c.Icon size={20} />
                  </span>
                  <span>
                    <span className="font-mono text-[11px] uppercase tracking-widest opacity-50 block">{c.label}</span>
                    <span className="font-display text-lg">{c.value}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <div className="p-6 md:p-8 rounded-md bg-charcoal border-2 border-charcoal-light">
              <h2 className="font-display text-2xl mb-6">Send A Message</h2>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
