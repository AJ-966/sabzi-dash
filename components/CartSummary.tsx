"use client";

import { formatPrice } from "@/lib/format";
import { useCart } from "./CartProvider";

export default function CartSummary() {
  const { subtotal, totalItems } = useCart();
  const delivery = totalItems === 0 ? 0 : subtotal > 2000 ? 0 : 150;

  return (
    <section
      aria-labelledby="cart-summary-heading"
      className="sticker-card flex flex-col gap-4 p-5"
    >
      <h2 id="cart-summary-heading" className="font-display text-xl font-bold">
        Order summary
      </h2>
      <dl className="flex flex-col gap-3">
        <div className="flex justify-between gap-4">
          <dt>Subtotal</dt>
          <dd className="font-mono">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>Delivery</dt>
          <dd className="font-mono">
            {delivery === 0 && totalItems > 0 ? "Free" : formatPrice(delivery)}
          </dd>
        </div>
        <div className="flex justify-between gap-4 border-t-2 border-dashed border-ink pt-3 font-bold">
          <dt>Total</dt>
          <dd className="font-mono">{formatPrice(subtotal + delivery)}</dd>
        </div>
      </dl>
      {totalItems > 0 && subtotal <= 2000 && (
        <p className="text-sm text-muted">
          Free delivery on orders over {formatPrice(2000)}.
        </p>
      )}
    </section>
  );
}
