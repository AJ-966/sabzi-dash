import type { Metadata } from "next";
import CartView from "@/components/CartView";

export const metadata: Metadata = {
  title: "Your cart",
  description: "Review your groceries and delivery total.",
};

export default function CartPage() {
  return <CartView />;
}
