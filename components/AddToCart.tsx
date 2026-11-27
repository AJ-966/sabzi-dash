"use client";

// Client Component: holds the chosen quantity in state and reacts to clicks.
import { useState } from "react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import Button from "./Button";
import QuantityStepper from "./QuantityStepper";

interface AddToCartProps {
  product: Product;
}

export default function AddToCart({ product }: AddToCartProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    // TODO (cart step): call useCart().addItem(product.id, quantity) here.
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  }

  if (!product.inStock) {
    return (
      <Button disabled variant="light">
        Out of stock
      </Button>
    );
  }

  return (
    <div className="flex flex-col gap-4">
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
      <Button onClick={handleAdd} className="self-start">
        Add to cart
      </Button>
      <p aria-live="polite" className="min-h-6 font-bold text-berry">
        {added ? `Added ${quantity} × ${product.name} to your cart.` : ""}
      </p>
    </div>
  );
}
