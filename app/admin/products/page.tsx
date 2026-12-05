import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import DeleteProductForm from "@/components/admin/DeleteProductForm";
import { categoryMap } from "@/lib/categories";
import { formatPrice } from "@/lib/format";
import { unitLabel } from "@/lib/labels";
import { requireAdmin } from "@/lib/authz";
import { listProducts } from "@/lib/services/products";
import { productQuerySchema } from "@/lib/validators";

export const metadata: Metadata = {
  title: "Products",
};

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function pageHref(page: number, query?: string) {
  const search = new URLSearchParams({ page: String(page) });
  if (query) search.set("q", query);
  return `/admin/products?${search.toString()}`;
}

export default async function AdminProductsPage({
  searchParams,
}: PageProps<"/admin/products">) {
  await requireAdmin();
  const rawSearch = await searchParams;
  const filters = productQuerySchema.parse({
    q: firstValue(rawSearch.q),
    page: firstValue(rawSearch.page),
    limit: 12,
  });
  const result = await listProducts(filters);
  const pageCount = Math.max(1, result.totalPages);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-black">Products</h1>
          <p className="mt-1 text-muted">{result.total} products in the catalogue</p>
        </div>
        <Button href="/admin/products/new">New product</Button>
      </header>

      <form method="get" className="sticker-card flex flex-wrap items-end gap-3 p-4">
        <label htmlFor="product-search" className="flex flex-1 flex-col gap-1.5 font-bold">
          Search products
          <input
            id="product-search"
            name="q"
            defaultValue={filters.q}
            placeholder="Search name or description"
            className="sticker-input"
          />
        </label>
        <Button type="submit" variant="secondary">
          Search
        </Button>
        {filters.q && (
          <Button href="/admin/products" variant="light">
            Clear
          </Button>
        )}
      </form>

      {result.data.length ? (
        <div className="overflow-x-auto rounded-2xl border-2 border-ink bg-milk">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="border-b-2 border-ink bg-pista">
              <tr>
                <th scope="col" className="p-3">Product</th>
                <th scope="col" className="p-3">Category</th>
                <th scope="col" className="p-3">Price</th>
                <th scope="col" className="p-3">Availability</th>
                <th scope="col" className="p-3">Organic</th>
                <th scope="col" className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {result.data.map((product) => (
                <tr key={product.id} className="border-b border-dashed border-ink/40 last:border-0">
                  <th scope="row" className="p-3 font-bold">{product.name}</th>
                  <td className="p-3">{categoryMap[product.category].name}</td>
                  <td className="p-3 font-mono">
                    {formatPrice(product.price)} / {unitLabel(product.unit)}
                  </td>
                  <td className="p-3">{product.inStock ? "In stock" : "Out of stock"}</td>
                  <td className="p-3">{product.organic ? "Yes" : "No"}</td>
                  <td className="p-3">
                    <div className="flex flex-wrap items-start gap-2">
                      <Button
                        href={`/admin/products/${product.id}/edit`}
                        variant="light"
                        size="sm"
                      >
                        Edit
                      </Button>
                      <DeleteProductForm productId={product.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="sticker-card p-5 text-muted">
          {filters.q ? "No products match your search." : "No products yet."}
        </div>
      )}

      <nav aria-label="Product pages" className="flex items-center justify-between gap-4">
        <span className="font-mono text-sm text-muted">
          Page {result.page} of {pageCount}
        </span>
        <div className="flex gap-2">
          <Link
            href={pageHref(Math.max(1, result.page - 1), filters.q)}
            aria-disabled={result.page <= 1}
            className={`rounded-full border-2 border-ink bg-milk px-4 py-2 font-bold ${result.page <= 1 ? "pointer-events-none opacity-50" : "hover:bg-pista"}`}
          >
            Previous
          </Link>
          <Link
            href={pageHref(Math.min(pageCount, result.page + 1), filters.q)}
            aria-disabled={result.page >= pageCount}
            className={`rounded-full border-2 border-ink bg-milk px-4 py-2 font-bold ${result.page >= pageCount ? "pointer-events-none opacity-50" : "hover:bg-pista"}`}
          >
            Next
          </Link>
        </div>
      </nav>
    </main>
  );
}
