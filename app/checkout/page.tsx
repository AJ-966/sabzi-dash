import type { Metadata } from "next";
import CheckoutView from "@/components/CheckoutView";
import { requireUser } from "@/lib/authz";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Enter your delivery details to place your grocery order.",
};

export default async function CheckoutPage() {
  await requireUser("/checkout");

  return <CheckoutView />;
}
