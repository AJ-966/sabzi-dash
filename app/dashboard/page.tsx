import type { OrderStatus } from "@prisma/client";
import { requireCustomer } from "@/lib/authz";
import { listCustomerOrders } from "@/lib/services/orders";
import { formatPrice } from "@/lib/format";
import Badge from "@/components/Badge";
import Link from "next/link";

const statusTones: Record<OrderStatus, "mango" | "pista" | "berry" | "ink" | "light"> = {
  CART: "light",
  PENDING: "mango",
  CONFIRMED: "pista",
  OUT_FOR_DELIVERY: "berry",
  DELIVERED: "pista",
  CANCELLED: "ink",
} as const;

export default async function DashboardPage() {
  const session = await requireCustomer("/dashboard");
  const orders = await listCustomerOrders(session.user.id);
  const totalSpent = orders.reduce((sum, order) => sum + (order.total ?? 0), 0);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-black">
          Welcome, {session.user.name}
        </h1>
        <p className="text-muted">Your orders and account activity.</p>
      </header>

      <section aria-label="Order summary" className="grid gap-4 sm:grid-cols-2">
        <div className="sticker-card flex flex-col gap-2 p-5">
          <p className="font-mono text-xs uppercase text-muted">Orders placed</p>
          <p className="font-display text-2xl font-black">{orders.length}</p>
        </div>
        <div className="sticker-card flex flex-col gap-2 p-5">
          <p className="font-mono text-xs uppercase text-muted">Order value</p>
          <p className="font-display text-2xl font-black">{formatPrice(totalSpent)}</p>
        </div>
      </section>

      <section aria-labelledby="orders-heading" className="flex flex-col gap-4">
        <h2 id="orders-heading" className="font-display text-2xl font-bold">
          Your orders
        </h2>
        {orders.length ? (
          <div className="flex flex-col gap-3">
            {orders.map((order) => (
              <Link
                key={order.id}
                href={`/dashboard/orders/${order.id}`}
                className="sticker-card grid gap-3 p-4 transition-transform hover:-translate-y-0.5 sm:grid-cols-[1fr_auto_auto_auto] sm:items-center"
              >
                <span className="font-mono font-bold">{order.orderNumber}</span>
                <span className="text-sm text-muted">
                  {(order.placedAt ?? order.createdAt).toLocaleDateString()}
                </span>
                <Badge tone={statusTones[order.status]}>
                  {order.status.replaceAll("_", " ")}
                </Badge>
                <span className="font-mono font-bold">{formatPrice(order.total ?? 0)}</span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="sticker-card p-5 text-muted">
            You haven&apos;t placed an order yet.
          </div>
        )}
      </section>
    </main>
  );
}
