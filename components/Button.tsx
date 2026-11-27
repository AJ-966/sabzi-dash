import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ink" | "light";
type Size = "md" | "sm";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  /** When set, renders a next/link instead of a <button>. */
  href?: string;
  children: ReactNode;
  className?: string;
}

const variants: Record<Variant, string> = {
  primary: "bg-beet text-white",
  secondary: "bg-mango text-ink",
  ink: "bg-ink text-white",
  light: "bg-milk text-ink",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-6 py-3 text-base",
  sm: "min-h-11 px-4 py-2 text-sm",
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  children,
  className,
  type = "button",
  ...rest
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink font-bold",
    "shadow-sticker-sm transition-all duration-150",
    "hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-sticker-press",
    "active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-sticker-sm",
    variants[variant],
    sizes[size],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
