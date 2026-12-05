import Link from "next/link";
import Badge from "@/components/Badge";
import { formatPrice } from "@/lib/format";
import { requireAdmin } from "@/lib/authz";
import { listTopRiders } from "@/lib/services/riders";
import { getAdminStats } from "@/lib/services/stats";

export default async function AdminPage() {
  await requireAdmin("/admin");
  const [stats, topRiders] = await Promise.all([
    getAdminStats(),
    listTopRiders(5),
  ]);
  const statCards = [
    { label: "Net revenue", value: formatPrice(stats.netRevenue) },
    { label: "Delivered revenue", value: formatPrice(stats.deliveredRevenue) },
    { label: "Pending revenue", value: formatPrice(stats.pendingRevenue) },
    { label: "Total orders", value: stats.totalOrders.toLocaleString() },
    { label: "Total customers", value: stats.totalCustomers.toLocaleString() },
    { label: "Total products", value: stats.totalProducts.toLocaleString() },
  ];
  const maxRevenue = Math.max(1, ...stats.revenueByDay.map((day) => day.revenue));
  const statusLabels = [
    "CART",
    "PENDING",
    "CONFIRMED",
    "OUT_FOR_DELIVERY",
    "DELIVERED",
    "CANCELLED",
  ] as const;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-black">Overview</h1>
        <p className="text-muted">Store performance and recent activity.</p>
      </header>

      <section aria-label="Store statistics" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((card, index) => (
          <article key={card.label} className="sticker-card flex flex-col gap-2 p-5">
            <p className="font-mono text-xs uppercase text-muted">{card.label}</p>
            <p className="font-display text-2xl font-black">{card.value}</p>
            {index === 0 && (
              <p className="text-xs text-muted">
                Confirmed, out for delivery and delivered order totals.
              </p>
            )}
          </article>
        ))}
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <section className="sticker-card flex flex-col gap-4 p-5">
          <h2 className="font-display text-xl font-bold">Orders by status</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b-2 border-ink">
                  <th scope="col" className="py-2">Status</th>
                  <th scope="col" className="py-2 text-right">Orders</th>
                </tr>
              </thead>
              <tbody>
                {statusLabels.map((status) => (
                  <tr key={status} className="border-b border-dashed border-ink/40 last:border-0">
                    <th scope="row" className="py-2 font-medium">
                      {status.replaceAll("_", " ")}
                    </th>
                    <td className="py-2 text-right font-mono">
                      {stats.orderCountsByStatus[status] ?? 0}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="sticker-card flex flex-col gap-4 p-5">
          <div>
            <h2 className="font-display text-xl font-bold">Revenue per day</h2>
            <p className="text-sm text-muted">Last 14 days</p>
          </div>
          <div
            role="img"
            aria-label="Daily revenue over the last 14 days"
            className="flex h-44 items-end gap-1 border-b-2 border-ink pb-1"
          >
            {stats.revenueByDay.map((day) => {
              const height = Math.max(3, Math.round((day.revenue / maxRevenue) * 100));
              return (
                <div
                  key={day.date}
                  title={`${day.date}: ${formatPrice(day.revenue)}`}
                  className="flex h-full flex-1 items-end"
                >
                  <div
                    className="w-full rounded-t-sm border border-ink bg-pista"
                    style={{ height: `${height}%` }}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-between font-mono text-[10px] text-muted">
            <span>{stats.revenueByDay[0]?.date}</span>
            <span>{stats.revenueByDay.at(-1)?.date}</span>
          </div>
        </section>
      </div>

      <section className="sticker-card flex flex-col gap-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold">Top riders</h2>
          <Link href="/admin/riders" className="font-bold text-berry hover:underline">
            Manage riders
          </Link>
        </div>
        {topRiders.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead>
                <tr className="border-b-2 border-ink">
                  <th scope="col" className="py-2">Rider</th>
                  <th scope="col" className="py-2">Email</th>
                  <th scope="col" className="py-2 text-right">Total orders</th>
                </tr>
              </thead>
              <tbody>
                {topRiders.map((rider) => (
                  <tr key={rider.id} className="border-b border-dashed border-ink/40 last:border-0">
                    <th scope="row" className="py-2 font-medium">{rider.name}</th>
                    <td className="py-2">{rider.email}</td>
                    <td className="py-2 text-right font-mono">{rider.totalOrders}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-muted">No riders have been added yet.</p>
        )}
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold">Recent orders</h2>
          <Link href="/admin/orders" className="font-bold text-berry hover:underline">
            View all orders
          </Link>
        </div>
        {stats.recentOrders.length ? (
          <div className="overflow-x-auto rounded-2xl border-2 border-ink bg-milk">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b-2 border-ink bg-pista">
                <tr>
                  <th scope="col" className="p-3">Order</th>
                  <th scope="col" className="p-3">Customer</th>
                  <th scope="col" className="p-3">Date</th>
                  <th scope="col" className="p-3">Status</th>
                  <th scope="col" className="p-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-dashed border-ink/40 last:border-0">
                    <td className="p-3 font-mono">
                      <Link href={`/admin/orders/${order.id}`} className="font-bold text-berry hover:underline">
                        {order.orderNumber}
                      </Link>
                    </td>
                    <td className="p-3">{order.customer.name}</td>
                    <td className="p-3">{order.createdAt.toLocaleDateString()}</td>
                    <td className="p-3">
                      <Badge tone="light">{order.status.replaceAll("_", " ")}</Badge>
                    </td>
                    <td className="p-3 text-right font-mono">{formatPrice(order.total ?? 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="sticker-card p-5 text-muted">There are no recent orders.</p>
        )}
      </section>
    </main>
  );
}
