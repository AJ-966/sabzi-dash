import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { updateProductAction } from "@/app/actions/products";
import ProductForm from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/authz";
import { getProduct } from "@/lib/services/products";
import { objectIdSchema } from "@/lib/validators";

export const metadata: Metadata = {
  title: "Edit product",
};

export default async function EditProductPage({
  params,
}: PageProps<"/admin/products/[id]/edit">) {
  await requireAdmin();
  const { id } = await params;
  const validId = objectIdSchema.safeParse(id);
  if (!validId.success) notFound();

  const product = await getProduct(validId.data);
  if (!product) notFound();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-6 py-10">
      <header>
        <h1 className="font-display text-3xl font-black">Edit product</h1>
        <p className="mt-1 text-muted">{product.name}</p>
      </header>
      <ProductForm
        action={updateProductAction.bind(null, product.id)}
        submitLabel="Save changes"
        initialValues={{
          name: product.name,
          category: product.category,
          price: String(product.price),
          unit: product.unit,
          image: product.image,
          rating: String(product.rating),
          inStock: product.inStock,
          organic: product.organic,
          description: product.description,
        }}
      />
    </main>
  );
}
