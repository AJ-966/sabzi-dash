import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import CategoryChip from "@/components/CategoryChip";
import ProductCard from "@/components/ProductCard";
import { categories, getCategory } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";

// Pre-render one page per category at build time.
export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Category not found" };
  return {
    title: category.name,
    description: `${category.description} Shop ${category.name.toLowerCase()} online with Sabzi Dash.`,
  };
}

export default async function CategoryPage({
  params,
}: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const items = getProductsByCategory(category.slug);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
      <header className="flex flex-col gap-3">
        <h1 className="font-display text-4xl font-black">{category.name}</h1>
        <p className="max-w-2xl text-lg text-muted">{category.description}</p>
        <p className="font-mono text-xs text-muted">
          {items.length} {items.length === 1 ? "product" : "products"}
        </p>
      </header>

      <nav aria-label="Categories" className="flex flex-wrap gap-3">
        {categories.map((c) => (
          <CategoryChip key={c.slug} category={c} active={c.slug === slug} />
        ))}
      </nav>

      {items.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              priority={i < 4}
              tilt={i % 2 ? 5 : -4}
            />
          ))}
        </div>
      ) : (
        <div className="sticker-card flex flex-col items-start gap-4 p-6">
          <p>Nothing in this aisle right now.</p>
          <Button href="/shop" variant="secondary" size="sm">
            Browse all products
          </Button>
        </div>
      )}
    </main>
  );
}
