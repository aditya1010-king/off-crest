import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Renders a product's artwork. Centralized so that once real product
 * photography exists, only this component needs to change (it already
 * uses next/image, so swapping SVG illustrations for JPGs/WebPs later is
 * a non-breaking change for every page that renders a product).
 */
export function ProductArt({
  src,
  alt,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 25vw, 50vw",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={cn("relative w-full h-full", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}
