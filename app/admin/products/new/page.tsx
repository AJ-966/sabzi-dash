import type { Metadata } from "next";
import { createProductAction } from "@/app/actions/products";
import ProductForm from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/authz";

export const metadata: Metadata = {
  title: "New product",
};

export default async function NewProductPage() {
  await requireAdmin();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-6 py-10">
      <header>
        <h1 className="font-display text-3xl font-black">New product</h1>
        <p className="mt-1 text-muted">Add a product to the catalogue.</p>
      </header>
      <ProductForm action={createProductAction} submitLabel="Create product" />
    </main>
  );
}
