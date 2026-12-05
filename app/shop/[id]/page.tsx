import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import Badge from "@/components/Badge";
import ProductCard from "@/components/ProductCard";
import { getCategory } from "@/lib/categories";
import { formatPrice } from "@/lib/format";
import { unitLabel } from "@/lib/labels";
import {
  getCatalogProduct,
  getRelatedCatalogProducts,
} from "@/lib/services/products";
import { objectIdSchema } from "@/lib/validators";

export async function generateMetadata({
  params,
}: PageProps<"/shop/[id]">): Promise<Metadata> {
  const { id } = await params;
  const validId = objectIdSchema.safeParse(id);
  if (!validId.success) return { title: "Product not found" };
  const product = await getCatalogProduct(validId.data);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: `${product.description} ${formatPrice(product.price)} per ${unitLabel(product.unit)}.`,
  };
}

// Server Component: reads the id from the URL and shows that record.
// Only the AddToCart control inside it is a Client Component.
export default async function ProductPage({ params }: PageProps<"/shop/[id]">) {
  const { id } = await params;
  const validId = objectIdSchema.safeParse(id);
  if (!validId.success) notFound();
  const product = await getCatalogProduct(validId.data);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = await getRelatedCatalogProducts(product.category, product.id);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-10">
      <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted">
        <Link href="/shop" className="hover:text-berry">
          Shop
        </Link>
        {category && (
          <>
            {" / "}
            <Link
              href={`/categories/${category.slug}`}
              className="hover:text-berry"
            >
              {category.name}
            </Link>
          </>
        )}
        {" / "}
        <span className="text-ink">{product.name}</span>
      </nav>

      <section className="grid gap-10 md:grid-cols-2">
        <div className="sticker-card overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            width={400}
            height={300}
            priority
            className="h-auto w-full"
          />
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-2">
            {category && <Badge tone="berry">{category.name}</Badge>}
            {product.organic && <Badge tone="pista">Organic</Badge>}
            {!product.inStock && <Badge tone="ink">Out of stock</Badge>}
          </div>

          <h1 className="font-display text-4xl font-black leading-tight">
            {product.name}
          </h1>

          <p className="flex flex-wrap items-baseline gap-3">
            <span className="rounded-xl border-2 border-ink bg-mango px-3 py-1 font-mono text-2xl font-bold shadow-sticker-sm">
              {formatPrice(product.price)}
            </span>
            <span className="font-mono text-sm text-muted">
              per {unitLabel(product.unit)}
            </span>
          </p>

          <p className="font-mono text-sm text-muted">
            {product.rating.toFixed(1)} out of 5 rating
          </p>

          <p className="text-lg leading-relaxed">{product.description}</p>

          <hr className="border-t-2 border-dashed border-ink" />

          <AddToCart product={product} />
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related" className="flex flex-col gap-5">
          <h2 id="related" className="font-display text-2xl font-bold">
            More from {category?.name ?? "this aisle"}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} tilt={i % 2 ? 5 : -4} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
