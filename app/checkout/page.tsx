import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Button from "@/components/Button";
import CartSummary from "@/components/CartSummary";
import CheckoutForm from "@/components/CheckoutForm";
import { calculateTotals } from "@/lib/pricing";
import { requireCustomer } from "@/lib/authz";
import { getCart } from "@/lib/services/cart";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Enter your delivery details to place your grocery order.",
};

export default async function CheckoutPage() {
  const session = await requireCustomer("/checkout");
  const cart = await getCart(session.user.id);
  if (!cart.items.length) redirect("/cart");
  const totals = calculateTotals(cart.subtotal);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
      <h1 className="font-display text-3xl font-black sm:text-4xl">Checkout</h1>
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
        <CheckoutForm />
        <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
          <CartSummary
            {...totals}
            totalItems={cart.items.reduce((sum, item) => sum + item.quantity, 0)}
          />
          <Button href="/cart" variant="light" className="w-full">
            Back to cart
          </Button>
        </aside>
      </div>
    </main>
  );
}
