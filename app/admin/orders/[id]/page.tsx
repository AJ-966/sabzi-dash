import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/Badge";
import OrderStatusForm from "@/components/admin/OrderStatusForm";
import { formatPrice } from "@/lib/format";
import { requireAdmin } from "@/lib/authz";
import { getAdminOrder } from "@/lib/services/orders";
import { objectIdSchema } from "@/lib/validators";

export const metadata: Metadata = {
  title: "Order details",
};

export default async function AdminOrderDetailPage({
  params,
}: PageProps<"/admin/orders/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const validId = objectIdSchema.safeParse(id);
  if (!validId.success) notFound();

  const order = await getAdminOrder(validId.data);
  if (!order) notFound();

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-10">
      <Link href="/admin/orders" className="font-mono text-sm text-berry hover:underline">
        ← All orders
      </Link>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-black">Order details</h1>
          <p className="mt-1 font-mono text-sm text-muted">{order.orderNumber}</p>
        </div>
        <Badge tone="light">{order.status.replaceAll("_", " ")}</Badge>
      </header>

      <section aria-label="Order items" className="flex flex-col gap-3">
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
          <h2 className="font-display text-xl font-bold">Customer & delivery</h2>
          <p className="font-bold">{order.customer.name}</p>
          <p>{order.customer.email}</p>
          <hr className="border-t-2 border-dashed border-ink" />
          <p>{order.fullName ?? "—"}</p>
          <p>{order.phone ?? "—"}</p>
          <p>{order.address ?? "—"}</p>
          <p>{order.city ?? "—"}</p>
          {order.deliveryNotes && (
            <p className="text-sm text-muted">{order.deliveryNotes}</p>
          )}
        </section>

        <section className="sticker-card flex flex-col gap-4 p-5">
          <h2 className="font-display text-xl font-bold">Totals</h2>
          <dl className="flex flex-col gap-3">
            <div className="flex justify-between gap-4">
              <dt>Subtotal</dt>
              <dd className="font-mono">
                {order.subtotal === null ? "—" : formatPrice(order.subtotal)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Delivery</dt>
              <dd className="font-mono">
                {order.deliveryFee === null
                  ? "—"
                  : order.deliveryFee === 0
                    ? "Free"
                    : formatPrice(order.deliveryFee)}
              </dd>
            </div>
            <div className="flex justify-between border-t-2 border-dashed border-ink pt-3 font-bold">
              <dt>Total</dt>
              <dd className="font-mono">
                {order.total === null ? "—" : formatPrice(order.total)}
              </dd>
            </div>
          </dl>
          <p className="text-sm text-muted">
            {order.paymentMethod === "cash-on-delivery"
              ? "Cash on delivery"
              : order.paymentMethod}
          </p>
        </section>
      </div>

      <section className="sticker-card flex flex-col gap-4 p-5">
        <h2 className="font-display text-xl font-bold">Update order status</h2>
        <OrderStatusForm orderId={order.id} currentStatus={order.status} />
      </section>
    </main>
  );
}
