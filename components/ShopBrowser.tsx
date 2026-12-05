"use client";

// Client Component: the search text, category filter and sort order are state
// that changes on every keystroke or click, so this part cannot run on the server.
import { useMemo, useState } from "react";
import type { Category as PrismaCategory } from "@prisma/client";
import type { Category, Product } from "@/types";
import { categoryFromSlug } from "@/lib/categories";
import Button from "./Button";
import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";
import SortSelect, { type SortOption } from "./SortSelect";
import { cn } from "@/lib/cn";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating" | "name";

const sortOptions: SortOption<SortKey>[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
  { value: "name", label: "Name: A to Z" },
];

interface ShopBrowserProps {
  products: Product[];
  categories: Category[];
}

export default function ShopBrowser({ products, categories }: ShopBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<PrismaCategory | "all">("all");
  const [sort, setSort] = useState<SortKey>("featured");
  const [inStockOnly, setInStockOnly] = useState(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = products.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (!inStockOnly || p.inStock) &&
        (q === "" || p.name.toLowerCase().includes(q)),
    );

    const sorted = [...filtered];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [products, query, category, sort, inStockOnly]);

  function reset() {
    setQuery("");
    setCategory("all");
    setSort("featured");
    setInStockOnly(false);
  }

  const chipClass = (active: boolean) =>
    cn(
      "min-h-11 rounded-full border-2 border-ink px-5 py-2 font-bold shadow-sticker-sm transition-all",
      "hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-sticker-press",
      active ? "bg-ink text-mango" : "bg-milk",
    );

  return (
    <div className="flex flex-col gap-6">
      <div className="sticker-card grid gap-4 p-5 md:grid-cols-[2fr_1fr]">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search mangoes, atta, eggs…"
          label="Search products"
        />
        <SortSelect value={sort} options={sortOptions} onChange={setSort} />

        <div className="flex flex-wrap items-center gap-3 md:col-span-2">
          <button
            type="button"
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
            className={chipClass(category === "all")}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              aria-pressed={category === categoryFromSlug(c.slug)}
              onClick={() => {
                const categoryValue = categoryFromSlug(c.slug);
                if (categoryValue) setCategory(categoryValue);
              }}
              className={chipClass(category === categoryFromSlug(c.slug))}
            >
              {c.name}
            </button>
          ))}
          <label className="ml-auto flex min-h-11 cursor-pointer items-center gap-2 font-bold">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="h-5 w-5 accent-beet"
            />
            In stock only
          </label>
        </div>
      </div>

      <p aria-live="polite" className="font-mono text-xs text-muted">
        Showing {visible.length} of {products.length} products
      </p>

      {visible.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              showCategory={category === "all"}
              priority={i < 4}
              tilt={i % 2 ? 5 : -4}
            />
          ))}
        </div>
      ) : (
        <div className="sticker-card flex flex-col items-start gap-4 p-6">
          <p className="font-bold">No products match your search.</p>
          <p className="text-muted">
            Try a different word, or clear the filters to see everything.
          </p>
          <Button variant="secondary" size="sm" onClick={reset}>
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
