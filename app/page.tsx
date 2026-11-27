import CategoryChip from "@/components/CategoryChip";
import ProductCard from "@/components/ProductCard";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

// Temporary preview of step 4. Replaced by the real home page later.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-6">
      <h1 className="font-display text-4xl font-black">Sabzi Dash</h1>

      <div className="flex flex-wrap gap-3">
        {categories.map((c, i) => (
          <CategoryChip key={c.slug} category={c} active={i === 5} />
        ))}
      </div>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.slice(0, 8).map((p, i) => (
          <ProductCard
            key={p.id}
            product={p}
            priority={i < 4}
            showCategory={i % 2 === 0}
            tilt={i % 2 ? 5 : -4}
          />
        ))}
      </section>
    </main>
  );
}
