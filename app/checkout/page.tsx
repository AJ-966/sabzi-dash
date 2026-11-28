import type { Metadata } from "next";
import CheckoutView from "@/components/CheckoutView";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Enter your delivery details to place your grocery order.",
};

export default function CheckoutPage() {
  return <CheckoutView />;
}
