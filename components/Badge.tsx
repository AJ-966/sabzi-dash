import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "mango" | "pista" | "beet" | "berry" | "ink" | "light";

interface BadgeProps {
  tone?: Tone;
  /** Tilt in degrees, for the sticker look. */
  tilt?: number;
  mono?: boolean;
  children: ReactNode;
  className?: string;
}

const tones: Record<Tone, string> = {
  mango: "bg-mango text-ink",
  pista: "bg-pista text-ink",
  beet: "bg-beet text-white",
  berry: "bg-berry text-white",
  ink: "bg-ink text-mango",
  light: "bg-milk text-ink",
};

export default function Badge({
  tone = "pista",
  tilt = 0,
  mono = false,
  children,
  className,
}: BadgeProps) {
  return (
    <span
      style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}
      className={cn(
        "inline-block rounded-full border-2 border-ink px-3 py-1 text-xs font-bold",
        mono && "font-mono",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
