"use client";

import { useState } from "react";
import Button from "./Button";
import CartSummary from "./CartSummary";
import CheckoutForm from "./CheckoutForm";
import { useCart } from "./CartProvider";

export default function CheckoutView() {
  const { totalItems } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (totalItems === 0 && !orderPlaced) {
    return (
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10">
        <h1 className="font-display text-3xl font-black sm:text-4xl">
          Checkout
        </h1>
        <section className="sticker-card flex flex-col items-start gap-4 p-6">
          <p className="text-lg font-bold">Your cart is empty.</p>
          <p className="text-muted">
            Add some groceries before you check out.
          </p>
          <Button href="/shop" variant="secondary">
            Browse the shop
          </Button>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
      <h1 className="font-display text-3xl font-black sm:text-4xl">Checkout</h1>
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
        <CheckoutForm onOrderPlaced={() => setOrderPlaced(true)} />
        <aside className="lg:sticky lg:top-24">
          <CartSummary />
        </aside>
      </div>
    </main>
  );
}
