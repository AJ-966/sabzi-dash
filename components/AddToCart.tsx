"use client";

import { useActionState, useState } from "react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import Button from "./Button";
import QuantityStepper from "./QuantityStepper";
import SubmitButton from "./SubmitButton";
import { addToCartAction } from "@/app/actions/cart";

interface AddToCartProps {
  product: Product;
}

export default function AddToCart({ product }: AddToCartProps) {
  const [quantity, setQuantity] = useState(1);
  const action = addToCartAction.bind(null, `/shop/${product.id}`);
  const [state, formAction] = useActionState(action, {});

  if (!product.inStock) {
    return (
      <Button disabled variant="light">
        Out of stock
      </Button>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="productId" value={product.id} />
      <input type="hidden" name="quantity" value={quantity} />
      <div className="flex flex-wrap items-center gap-4">
        <QuantityStepper
          value={quantity}
          onChange={setQuantity}
          label={`Quantity of ${product.name}`}
        />
        <span className="font-mono text-sm text-muted">
          Total {formatPrice(product.price * quantity)}
        </span>
      </div>
      <SubmitButton pendingText="Adding…" className="self-start">
        Add to cart
      </SubmitButton>
      <p aria-live="polite" className="min-h-6 font-bold text-berry">
        {state.message ?? state.error}
      </p>
    </form>
  );
}
