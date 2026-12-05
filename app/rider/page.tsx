import type { Metadata } from "next";
import Image from "next/image";
import Badge from "@/components/Badge";
import {
  AdvanceOrderButton,
  CancelDeliveryButton,
  ClaimOrderButton,
} from "@/components/rider/OrderActionButtons";
import { formatPrice } from "@/lib/format";
import { requireRider } from "@/lib/authz";
import { getRiderDashboardData } from "@/lib/services/orders";

export const metadata: Metadata = {
  title: "Rider dashboard",
};

function formatOrderTime(date: Date) {
  return new Intl.DateTimeFormat("en-PK", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function OrderItems({
  items,
}: {
  items: { name: string; image: string; quantity: number }[];
}) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={`${item.name}-${item.quantity}`} className="flex items-center gap-3">
          <Image
            src={item.image}
            alt=""
            width={56}
            height={56}
            className="h-14 w-14 rounded-lg border-2 border-ink bg-milk object-cover"
          />
          <p className="font-bold">
            {item.name} <span className="font-mono text-sm">× {item.quantity}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

export default async function RiderPage() {
  const session = await requireRider("/rider");
  const dashboard = await getRiderDashboardData(session.user.id);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-10">
      <header className="flex flex-col gap-6">
        <div>
          <p className="font-mono text-sm uppercase tracking-wide text-muted">
            Rider dashboard
          </p>
          <h1 className="mt-1 font-display text-3xl font-black">
            Welcome, {dashboard.rider.name}
          </h1>
        </div>
        <dl className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Total orders taken", value: dashboard.rider.totalOrders },
            { label: "Active", value: dashboard.active },
            { label: "Delivered", value: dashboard.delivered },
          ].map((stat) => (
            <div key={stat.label} className="sticker-card flex flex-col gap-2 p-5">
              <dt className="text-sm font-bold text-muted">{stat.label}</dt>
              <dd className="font-display text-3xl font-black">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section aria-labelledby="available-orders-heading" className="flex flex-col gap-5">
        <div>
          <h2 id="available-orders-heading" className="font-display text-2xl font-black">
            Available orders
          </h2>
          <p className="mt-1 text-sm text-muted">Oldest orders are shown first.</p>
        </div>
        {dashboard.available.length === 0 ? (
          <p className="sticker-card p-5 text-muted">There are no available orders right now.</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {dashboard.available.map((order) => (
              <article key={order.id} className="sticker-card flex flex-col gap-5 p-5">
                <header className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold">{order.orderNumber}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {formatOrderTime(order.placedAt ?? order.createdAt)}
                    </p>
                  </div>
                  <Badge tone="light">{order.city ?? "City not provided"}</Badge>
                </header>
                <OrderItems items={order.items} />
                <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-ink pt-4">
                  <p className="font-bold">
                    Cash to collect{" "}
                    <span className="font-mono">{formatPrice(order.total ?? 0)}</span>
                  </p>
                  <ClaimOrderButton orderId={order.id} />
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="active-orders-heading" className="flex flex-col gap-5">
        <div>
          <h2 id="active-orders-heading" className="font-display text-2xl font-black">
            My active orders
          </h2>
        </div>
        {dashboard.activeOrders.length === 0 ? (
          <p className="sticker-card p-5 text-muted">You have no active deliveries.</p>
        ) : (
          <div className="flex flex-col gap-5">
            {dashboard.activeOrders.map((order) => (
              <article key={order.id} className="sticker-card grid gap-6 p-5 lg:grid-cols-[1fr_auto]">
                <div className="flex flex-col gap-5">
                  <header className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-bold">{order.orderNumber}</h3>
                      <p className="mt-1 text-sm text-muted">
                        {formatOrderTime(order.placedAt ?? order.createdAt)}
                      </p>
                    </div>
                    <Badge tone="light">{order.status.replaceAll("_", " ")}</Badge>
                  </header>
                  <div>
                    <h4 className="mb-2 font-bold">Delivery details</h4>
                    <p>{order.customerName}</p>
                    {order.phone && (
                      <p>
                        <a className="font-bold text-berry underline" href={`tel:${order.phone}`}>
                          {order.phone}
                        </a>
                      </p>
                    )}
                    <p>{order.address ?? "Address not provided"}</p>
                    <p>{order.city ?? "City not provided"}</p>
                    {order.deliveryNotes && (
                      <p className="mt-2 text-sm text-muted">
                        Notes: {order.deliveryNotes}
                      </p>
                    )}
                  </div>
                  <OrderItems items={order.items} />
                </div>
                <aside className="flex min-w-52 flex-col items-start gap-4 lg:border-l-2 lg:border-dashed lg:border-ink lg:pl-6">
                  <p className="font-bold">
                    Total to collect
                    <span className="mt-1 block font-mono text-lg">
                      {formatPrice(order.total ?? 0)}
                    </span>
                  </p>
                  {order.status === "CONFIRMED" ? (
                    <AdvanceOrderButton
                      orderId={order.id}
                      nextStatus="OUT_FOR_DELIVERY"
                      label="Mark out for delivery"
                    />
                  ) : (
                    <AdvanceOrderButton
                      orderId={order.id}
                      nextStatus="DELIVERED"
                      label="Mark delivered"
                    />
                  )}
                  <CancelDeliveryButton orderId={order.id} />
                </aside>
              </article>
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="order-history-heading" className="flex flex-col gap-5">
        <h2 id="order-history-heading" className="font-display text-2xl font-black">
          My history
        </h2>
        {dashboard.history.length === 0 ? (
          <p className="sticker-card p-5 text-muted">Completed and cancelled orders will appear here.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {dashboard.history.map((order) => (
              <article
                key={order.id}
                className="sticker-card flex flex-wrap items-center justify-between gap-4 p-4"
              >
                <div>
                  <h3 className="font-bold">{order.orderNumber}</h3>
                  <p className="text-sm text-muted">
                    {formatOrderTime(order.placedAt ?? order.createdAt)} · {order.city ?? "City not provided"}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Badge tone="light">{order.status}</Badge>
                  <span className="font-mono font-bold">
                    {formatPrice(order.total ?? 0)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
