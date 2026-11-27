import Link from "next/link";
import type { Category, Tint } from "@/types";
import { cn } from "@/lib/cn";

interface CategoryChipProps {
  category: Category;
  /** Marks the chip as the current selection. */
  active?: boolean;
  /** Override the link target. Defaults to the category page. */
  href?: string;
}

const tints: Record<Tint, string> = {
  beet: "bg-beet text-white",
  pista: "bg-pista text-ink",
  mango: "bg-mango text-ink",
  berry: "bg-berry text-white",
};

export default function CategoryChip({
  category,
  active = false,
  href,
}: CategoryChipProps) {
  return (
    <Link
      href={href ?? `/categories/${category.slug}`}
      aria-current={active ? "true" : undefined}
      className={cn(
        "inline-flex min-h-11 items-center rounded-full border-2 border-ink px-5 py-2 font-bold",
        "shadow-sticker-sm transition-all duration-150",
        "hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-sticker-press",
        active ? "bg-ink text-mango" : tints[category.tint],
      )}
    >
      {category.name}
    </Link>
  );
}
