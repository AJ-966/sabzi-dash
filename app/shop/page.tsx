import type { Metadata } from "next";
import ShopBrowser from "@/components/ShopBrowser";
import { categories } from "@/lib/categories";
import { listCatalogProducts } from "@/lib/services/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse every fresh product on Sabzi Dash. Search, filter by aisle and sort by price or rating.",
};

// Server Component: renders the page shell and hands the data to the
// interactive ShopBrowser Client Component.
export default async function ShopPage() {
  const products = await listCatalogProducts();

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-4xl font-black">Shop all</h1>
        <p className="max-w-2xl text-lg text-muted">
          Fresh fruit, sabzi, dairy, bakery, meat and pantry staples, all in one
          place.
        </p>
      </header>
      <ShopBrowser products={products} categories={categories} />
    </main>
  );
}
