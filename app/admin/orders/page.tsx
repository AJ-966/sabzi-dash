import type { Metadata } from "next";
import Link from "next/link";
import Badge from "@/components/Badge";
import { formatPrice } from "@/lib/format";
import { requireAdmin } from "@/lib/authz";
import { listAdminOrders } from "@/lib/services/orders";
import { orderListQuerySchema } from "@/lib/validators";

export const metadata: Metadata = {
  title: "Orders",
};

const statuses = [
  "CART",
  "PENDING",
  "CONFIRMED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
] as const;

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function pageHref(page: number, status?: string) {
  const search = new URLSearchParams({ page: String(page) });
  if (status) search.set("status", status);
  return `/admin/orders?${search.toString()}`;
}

export default async function AdminOrdersPage({
  searchParams,
}: PageProps<"/admin/orders">) {
  await requireAdmin();
  const rawSearch = await searchParams;
  const filters = orderListQuerySchema.parse({
    status: firstValue(rawSearch.status),
    page: firstValue(rawSearch.page),
    limit: 12,
  });
  const result = await listAdminOrders(filters);
  const pageCount = Math.max(1, result.totalPages);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-black">Orders</h1>
          <p className="mt-1 text-muted">{result.total} matching orders</p>
        </div>
        <form method="get" className="flex flex-wrap items-end gap-3">
          <label htmlFor="order-status" className="flex flex-col gap-1.5 font-bold">
            Status
            <select
              id="order-status"
              name="status"
              defaultValue={filters.status ?? ""}
              className="sticker-input"
            >
              <option value="">All placed orders</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status.replaceAll("_", " ")}
                </option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className="min-h-11 rounded-full border-2 border-ink bg-mango px-5 py-2 font-bold shadow-sticker-sm"
          >
            Filter
          </button>
        </form>
      </header>

      {result.data.length ? (
        <div className="overflow-x-auto rounded-2xl border-2 border-ink bg-milk">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b-2 border-ink bg-pista">
              <tr>
                <th scope="col" className="p-3">Order number</th>
                <th scope="col" className="p-3">Customer</th>
                <th scope="col" className="p-3">Rider</th>
                <th scope="col" className="p-3">Date</th>
                <th scope="col" className="p-3">Status</th>
                <th scope="col" className="p-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {result.data.map((order) => (
                <tr key={order.id} className="border-b border-dashed border-ink/40 last:border-0">
                  <th scope="row" className="p-3 font-mono">
                    <Link href={`/admin/orders/${order.id}`} className="font-bold text-berry hover:underline">
                      {order.orderNumber}
                    </Link>
                  </th>
                  <td className="p-3">{order.customer.name}</td>
                  <td className="p-3">{order.rider?.name ?? "Not taken yet"}</td>
                  <td className="p-3">{order.createdAt.toLocaleDateString()}</td>
                  <td className="p-3">
                    <Badge tone="light">{order.status.replaceAll("_", " ")}</Badge>
                  </td>
                  <td className="p-3 text-right font-mono">
                    {order.total === null ? "—" : formatPrice(order.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="sticker-card p-5 text-muted">No orders match this filter.</p>
      )}

      <nav aria-label="Order pages" className="flex items-center justify-between gap-4">
        <span className="font-mono text-sm text-muted">
          Page {result.page} of {pageCount}
        </span>
        <div className="flex gap-2">
          <Link
            href={pageHref(Math.max(1, result.page - 1), filters.status)}
            aria-disabled={result.page <= 1}
            className={`rounded-full border-2 border-ink bg-milk px-4 py-2 font-bold ${result.page <= 1 ? "pointer-events-none opacity-50" : "hover:bg-pista"}`}
          >
            Previous
          </Link>
          <Link
            href={pageHref(Math.min(pageCount, result.page + 1), filters.status)}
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
