import type { Metadata } from "next";
import CartView from "@/components/CartView";
import { calculateTotals } from "@/lib/pricing";
import { requireCustomer } from "@/lib/authz";
import { getCart } from "@/lib/services/cart";

export const metadata: Metadata = {
  title: "Your cart",
  description: "Review your groceries and delivery total.",
};

export default async function CartPage() {
  const session = await requireCustomer("/cart");
  const cart = await getCart(session.user.id);
  const totals = calculateTotals(cart.subtotal);

  return (
    <CartView
      items={cart.items.map(({ product, quantity }) => ({ product, quantity }))}
      {...totals}
    />
  );
}
