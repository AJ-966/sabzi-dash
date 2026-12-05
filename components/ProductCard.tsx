import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Product } from "@/types";
import { categoryToSlug, getCategory } from "@/lib/categories";
import { formatPrice } from "@/lib/format";
import { unitLabel } from "@/lib/labels";
import { cn } from "@/lib/cn";
import Badge from "./Badge";
import Button from "./Button";

interface ProductCardProps {
  product: Product;
  /** Show the category name above the title (useful on mixed lists). */
  showCategory?: boolean;
  /** Tilt of the price sticker, in degrees. */
  tilt?: number;
  /** Load the image eagerly, for cards at the top of the page. */
  priority?: boolean;
  /**
   * Replaces the default "View details" button. Lets a page plug in an
   * interactive Client Component (such as add-to-cart) while the card
   * itself stays a Server Component.
   */
  footer?: ReactNode;
  className?: string;
}

export default function ProductCard({
  product,
  showCategory = false,
  tilt = -4,
  priority = false,
  footer,
  className,
}: ProductCardProps) {
  const category = getCategory(categoryToSlug(product.category));
  const href = `/shop/${product.id}`;

  return (
    <article
      className={cn("sticker-card flex flex-col overflow-hidden", className)}
    >
      <Link href={href} className="relative block" tabIndex={-1} aria-hidden>
        <Image
          src={product.image}
          alt=""
          width={400}
          height={300}
          priority={priority}
          className={cn("h-auto w-full", !product.inStock && "opacity-50")}
        />
        <Badge
          tone="mango"
          mono
          tilt={tilt}
          className="absolute right-3 top-3 shadow-sticker-sm"
        >
          {formatPrice(product.price)}
        </Badge>
        {!product.inStock && (
          <Badge tone="ink" className="absolute bottom-3 left-3">
            Out of stock
          </Badge>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        {showCategory && category && (
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            {category.name}
          </p>
        )}
        <h3 className="text-lg font-bold leading-tight">
          <Link href={href} className="hover:text-berry">
            {product.name}
          </Link>
        </h3>
        <p className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
          <span>per {unitLabel(product.unit)}</span>
          <span aria-hidden>·</span>
          <span>{product.rating.toFixed(1)} rating</span>
          {product.organic && <Badge tone="pista">Organic</Badge>}
        </p>

        <div className="mt-auto pt-2">
          {footer ?? (
            <Button href={href} variant="ink" size="sm" className="w-full">
              View details
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
