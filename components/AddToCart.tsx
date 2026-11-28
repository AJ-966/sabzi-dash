"use client";

// Client Component: holds the chosen quantity in state and reacts to clicks.
import { useState } from "react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import Button from "./Button";
import { useCart } from "./CartProvider";
import QuantityStepper from "./QuantityStepper";

interface AddToCartProps {
  product: Product;
}

export default function AddToCart({ product }: AddToCartProps) {
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const { addItem, items } = useCart();

  function handleAdd() {
    const currentQuantity =
      items.find((item) => item.productId === product.id)?.quantity ?? 0;
    const addedQuantity = Math.min(quantity, 20 - currentQuantity);
    addItem(product.id, quantity);
    setMessage(
      addedQuantity > 0
        ? `Added ${addedQuantity} × ${product.name} to your cart.`
        : `Maximum quantity reached: 20 × ${product.name}.`,
    );
    window.setTimeout(() => setMessage(""), 2000);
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
        {message}
      </p>
    </div>
  );
}
