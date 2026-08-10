import { ButtonHTMLAttributes, forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "dark";
type Size = "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary: "bg-crest-red text-paper shadow-panel hover:-translate-y-0.5 active:translate-y-0",
  outline: "bg-transparent border-2 border-paper text-paper hover:bg-paper hover:text-ink",
  ghost: "bg-transparent border-2 border-charcoal-light text-paper hover:border-paper",
  dark: "bg-ink text-paper shadow-panel hover:-translate-y-0.5 active:translate-y-0",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2.5 text-xs",
  md: "px-6 py-3.5 text-sm",
  lg: "px-8 py-4 text-sm",
};

const base =
  "inline-flex items-center justify-center gap-2 font-mono font-bold uppercase tracking-wider rounded-sm transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crest-red";

/** Standard button for in-page actions. */
export const Button = forwardRef<HTMLButtonElement, ButtonBaseProps & ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ variant = "primary", size = "md", className, children, ...props }, ref) => (
    <button ref={ref} className={cn(base, variantClasses[variant], sizeClasses[size], className)} {...props}>
      {children}
    </button>
  )
);
Button.displayName = "Button";

/** Same visual style as Button, but renders a Next.js Link for navigation. */
export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
}: ButtonBaseProps & { href: string }) {
  return (
    <Link href={href} className={cn(base, variantClasses[variant], sizeClasses[size], className)}>
      {children}
    </Link>
  );
}
