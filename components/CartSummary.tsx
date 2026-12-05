import { formatPrice } from "@/lib/format";

interface CartSummaryProps {
  subtotal: number;
  deliveryFee: number;
  total: number;
  totalItems: number;
}

export default function CartSummary({
  subtotal,
  deliveryFee,
  total,
  totalItems,
}: CartSummaryProps) {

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
            {deliveryFee === 0 && totalItems > 0 ? "Free" : formatPrice(deliveryFee)}
          </dd>
        </div>
        <div className="flex justify-between gap-4 border-t-2 border-dashed border-ink pt-3 font-bold">
          <dt>Total</dt>
          <dd className="font-mono">{formatPrice(total)}</dd>
        </div>
      </dl>
      {totalItems > 0 && deliveryFee > 0 && (
        <p className="text-sm text-muted">
          Free delivery on orders over {formatPrice(2000)}.
        </p>
      )}
    </section>
  );
}
