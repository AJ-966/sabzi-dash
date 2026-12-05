import type { Metadata } from "next";
import CartView from "@/components/CartView";
import { requireUser } from "@/lib/authz";

export const metadata: Metadata = {
  title: "Your cart",
  description: "Review your groceries and delivery total.",
};

export default async function CartPage() {
  await requireUser("/cart");

  return <CartView />;
}
