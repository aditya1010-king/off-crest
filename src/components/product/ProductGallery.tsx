"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const [zoomStyle, setZoomStyle] = useState<{ x: number; y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomStyle({ x, y });
  }

  const gallery = images.length ? images : ["/images/products/placeholder.svg"];

  return (
    <div className="flex flex-col gap-4">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setZoomStyle(null)}
        className="relative aspect-square rounded-md overflow-hidden card-panel bg-charcoal cursor-zoom-in"
      >
        <Image
          src={gallery[active] ?? gallery[0] ?? ""}
          alt={`${name} — view ${active + 1}`}
          fill
          priority
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover transition-transform duration-200"
          style={
            zoomStyle
              ? { transform: "scale(1.6)", transformOrigin: `${zoomStyle.x}% ${zoomStyle.y}%` }
              : undefined
          }
        />
      </div>

      {gallery.length > 1 && (
        <div className="flex gap-3" role="tablist" aria-label="Product images">
          {gallery.map((img, i) => (
            <button
              key={img + i}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={cn(
                "relative w-16 h-16 md:w-20 md:h-20 rounded-sm overflow-hidden border-2 flex-shrink-0",
                active === i ? "border-crest-red" : "border-charcoal-light opacity-70 hover:opacity-100"
              )}
            >
              <Image src={img} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
