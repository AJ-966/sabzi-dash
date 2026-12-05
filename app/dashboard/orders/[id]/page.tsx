import type { OrderStatus } from "@prisma/client";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/Badge";
import CancelOrderButton from "@/components/CancelOrderButton";
import { formatPrice } from "@/lib/format";
import { requireCustomer } from "@/lib/authz";
import { getCustomerOrder } from "@/lib/services/orders";
import { objectIdSchema, placedQuerySchema } from "@/lib/validators";

export const metadata: Metadata = {
  title: "Order details",
};

const statusTones: Record<OrderStatus, "mango" | "pista" | "berry" | "ink" | "light"> = {
  CART: "light",
  PENDING: "mango",
  CONFIRMED: "pista",
  OUT_FOR_DELIVERY: "berry",
  DELIVERED: "pista",
  CANCELLED: "ink",
} as const;

export default async function OrderDetailPage({
  params,
  searchParams,
}: PageProps<"/dashboard/orders/[id]">) {
  const session = await requireCustomer("/dashboard/orders");
  const { id } = await params;
  const validId = objectIdSchema.safeParse(id);
  if (!validId.success) notFound();

  const order = await getCustomerOrder(validId.data, session.user.id);
  if (!order) notFound();
  const query = placedQuerySchema.parse(await searchParams);

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 py-10">
      <Link href="/dashboard" className="font-mono text-sm text-berry hover:underline">
        ← All orders
      </Link>
      {query.placed === "1" && (
        <section className="sticker-card flex flex-col gap-2 bg-pista-tint p-5" role="status">
          <h1 className="font-display text-2xl font-black">Order placed</h1>
          <p>
            Your order number is{" "}
            <strong className="font-mono">{order.orderNumber}</strong>.
          </p>
        </section>
      )}

      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-black">Order details</h1>
          <p className="mt-1 font-mono text-sm text-muted">{order.orderNumber}</p>
        </div>
        <Badge tone={statusTones[order.status]}>
          {order.status.replaceAll("_", " ")}
        </Badge>
      </header>

      <section aria-label="Items" className="flex flex-col gap-3">
        {order.items.map((item) => (
          <article
            key={item.id}
            className="sticker-card grid gap-4 p-4 sm:grid-cols-[80px_1fr_auto]"
          >
            <Image
              src={item.product.image}
              alt={item.product.name}
              width={80}
              height={80}
              className="h-20 w-20 rounded-xl border-2 border-ink bg-milk object-cover"
            />
            <div className="flex flex-col justify-center">
              <h2 className="font-bold">{item.product.name}</h2>
              <p className="font-mono text-sm text-muted">
                {item.quantity} × {formatPrice(item.unitPrice ?? 0)}
              </p>
            </div>
            <p className="self-center font-mono font-bold">
              {formatPrice((item.unitPrice ?? 0) * item.quantity)}
            </p>
          </article>
        ))}
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="sticker-card flex flex-col gap-3 p-5">
          <h2 className="font-display text-xl font-bold">Delivery details</h2>
          <p>{order.fullName}</p>
          <p>{order.phone}</p>
          <p>{order.address}</p>
          <p>{order.city}</p>
          {order.deliveryNotes && (
            <p className="text-sm text-muted">{order.deliveryNotes}</p>
          )}
        </section>

        <section className="sticker-card flex flex-col gap-4 p-5">
          <h2 className="font-display text-xl font-bold">Order total</h2>
          <dl className="flex flex-col gap-3">
            <div className="flex justify-between gap-4">
              <dt>Subtotal</dt>
              <dd className="font-mono">{formatPrice(order.subtotal ?? 0)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Delivery</dt>
              <dd className="font-mono">
                {order.deliveryFee === 0 ? "Free" : formatPrice(order.deliveryFee ?? 0)}
              </dd>
            </div>
            <div className="flex justify-between border-t-2 border-dashed border-ink pt-3 font-bold">
              <dt>Total</dt>
              <dd className="font-mono">{formatPrice(order.total ?? 0)}</dd>
            </div>
          </dl>
          <p className="text-sm text-muted">Cash on delivery</p>
        </section>
      </div>

      {order.status === "PENDING" && <CancelOrderButton orderId={order.id} />}
    </main>
  );
}
