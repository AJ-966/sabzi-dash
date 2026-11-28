"use client";

import Link from "next/link";
import { products } from "@/data/products";
import Button from "./Button";
import CartItemRow from "./CartItemRow";
import CartSummary from "./CartSummary";
import { useCart } from "./CartProvider";

export default function CartView() {
  const { items } = useCart();

  const cartItems = items.flatMap((item) => {
    const product = products.find((candidate) => candidate.id === item.productId);
    return product ? [{ ...item, product }] : [];
  });

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
      <div className="flex flex-col gap-2">
        <Link href="/shop" className="font-mono text-sm text-berry hover:underline">
          ← Continue shopping
        </Link>
        <h1 className="font-display text-3xl font-black sm:text-4xl">Your cart</h1>
      </div>

      {cartItems.length === 0 ? (
        <section className="sticker-card flex flex-col items-start gap-4 p-6">
          <p className="text-lg font-bold">Your cart is empty.</p>
          <p className="text-muted">
            Find fresh groceries and add something you love.
          </p>
          <Button href="/shop" variant="secondary">
            Browse the shop
          </Button>
        </section>
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-4">
            {cartItems.map(({ product, quantity }) => (
              <CartItemRow
                key={product.id}
                product={product}
                quantity={quantity}
              />
            ))}
          </div>
          <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
            <CartSummary />
            <Button href="/checkout" className="w-full">
              Proceed to checkout
            </Button>
          </aside>
        </div>
      )}
    </main>
  );
}
