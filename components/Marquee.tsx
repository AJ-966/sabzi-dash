import { cn } from "@/lib/cn";

interface MarqueeProps {
  items: string[];
  className?: string;
}

/** Scrolling announcement strip. Items are repeated so the loop is seamless. */
export default function Marquee({ items, className }: MarqueeProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border-2 border-ink bg-ink py-3 font-mono text-xs tracking-wider text-mango",
        className,
      )}
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center"
          >
            {items.map((item, i) => (
              <li key={item} className="flex items-center">
                <span className={i % 2 ? "text-pista" : undefined}>
                  {item.toUpperCase()}
                </span>
                <span aria-hidden className="mx-6 text-beet">
                  ●
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
