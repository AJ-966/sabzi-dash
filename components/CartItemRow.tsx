import Image from "next/image";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { unitLabel } from "@/lib/labels";
import { removeCartItemAction } from "@/app/actions/cart";
import QuantityStepper from "./QuantityStepper";
import SubmitButton from "./SubmitButton";

interface CartItemRowProps {
  product: Product;
  quantity: number;
}

export default function CartItemRow({
  product,
  quantity,
}: CartItemRowProps) {
  return (
    <article className="sticker-card grid gap-4 p-4 sm:grid-cols-[112px_1fr_auto] sm:items-center">
      <Image
        src={product.image}
        alt={product.name}
        width={112}
        height={112}
        className="h-28 w-28 rounded-xl border-2 border-ink bg-milk object-cover"
      />
      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-bold">{product.name}</h2>
        <p className="font-mono text-sm text-muted">
          {formatPrice(product.price)} per {unitLabel(product.unit)}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <QuantityStepper
            value={quantity}
            productId={product.id}
            label={`Quantity of ${product.name}`}
          />
          <form action={removeCartItemAction}>
            <input type="hidden" name="productId" value={product.id} />
            <SubmitButton
              pendingText="Removing…"
              className="bg-milk min-h-11 px-4 py-2 text-sm"
              aria-label={`Remove ${product.name} from cart`}
            >
              Remove
            </SubmitButton>
          </form>
        </div>
      </div>
      <p className="font-mono text-lg font-bold sm:text-right">
        {formatPrice(product.price * quantity)}
      </p>
    </article>
  );
}
