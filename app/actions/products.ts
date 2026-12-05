"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api";
import { requireAdmin } from "@/lib/authz";
import {
  createProduct,
  deleteProduct,
  updateProduct,
} from "@/lib/services/products";
import {
  createProductSchema,
  objectIdSchema,
  updateProductSchema,
} from "@/lib/validators";
import type { ZodIssue } from "zod";

export type ProductField =
  | "name"
  | "category"
  | "price"
  | "unit"
  | "image"
  | "rating"
  | "inStock"
  | "organic"
  | "description";

export interface ProductActionState {
  error?: string;
  message?: string;
  fieldErrors?: Partial<Record<ProductField, string>>;
}

export type ProductFormAction = (
  previousState: ProductActionState,
  formData: FormData,
) => Promise<ProductActionState>;

function formString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function productFormData(formData: FormData) {
  const price = formString(formData, "price");
  const rating = formString(formData, "rating");
  return {
    name: formString(formData, "name"),
    category: formString(formData, "category"),
    price: price === "" ? Number.NaN : Number(price),
    unit: formString(formData, "unit"),
    image: formString(formData, "image"),
    rating: rating === "" ? Number.NaN : Number(rating),
    inStock: formData.get("inStock") === "on",
    organic: formData.get("organic") === "on",
    description: formString(formData, "description"),
  };
}

function getFieldErrors(
  issues: readonly ZodIssue[],
): ProductActionState["fieldErrors"] {
  const fieldErrors: NonNullable<ProductActionState["fieldErrors"]> = {};

  for (const issue of issues) {
    const field = issue.path[0];
    if (typeof field !== "string") continue;
    if (field === "name" && !fieldErrors.name) fieldErrors.name = issue.message;
    if (field === "category" && !fieldErrors.category) fieldErrors.category = issue.message;
    if (field === "price" && !fieldErrors.price) fieldErrors.price = issue.message;
    if (field === "unit" && !fieldErrors.unit) fieldErrors.unit = issue.message;
    if (field === "image" && !fieldErrors.image) fieldErrors.image = issue.message;
    if (field === "rating" && !fieldErrors.rating) fieldErrors.rating = issue.message;
    if (field === "inStock" && !fieldErrors.inStock) fieldErrors.inStock = issue.message;
    if (field === "organic" && !fieldErrors.organic) fieldErrors.organic = issue.message;
    if (field === "description" && !fieldErrors.description) fieldErrors.description = issue.message;
  }
  return fieldErrors;
}

function revalidateProductPages() {
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  revalidatePath("/");
}

export async function createProductAction(
  _previousState: ProductActionState,
  formData: FormData,
): Promise<ProductActionState> {
  await requireAdmin();
  const parsed = createProductSchema.safeParse(productFormData(formData));
  if (!parsed.success) {
    return { fieldErrors: getFieldErrors(parsed.error.issues) };
  }

  try {
    await createProduct(parsed.data);
  } catch (error) {
    if (error instanceof ApiError) return { error: error.message };
    throw error;
  }

  revalidateProductPages();
  redirect("/admin/products");
}

export async function updateProductAction(
  id: string,
  _previousState: ProductActionState,
  formData: FormData,
): Promise<ProductActionState> {
  await requireAdmin();
  const validId = objectIdSchema.safeParse(id);
  if (!validId.success) return { error: "Invalid product id." };

  const parsed = updateProductSchema.safeParse(productFormData(formData));
  if (!parsed.success) {
    return { fieldErrors: getFieldErrors(parsed.error.issues) };
  }

  try {
    await updateProduct(validId.data, parsed.data);
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 404) return { error: "Product not found." };
      return { error: "Unable to update this product." };
    }
    throw error;
  }

  revalidateProductPages();
  redirect("/admin/products");
}

export async function deleteProductAction(
  _previousState: ProductActionState,
  formData: FormData,
): Promise<ProductActionState> {
  await requireAdmin();
  const id = objectIdSchema.safeParse(formString(formData, "productId"));
  if (!id.success) return { error: "Invalid product id." };

  try {
    await deleteProduct(id.data);
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 409) {
        return {
          error: "Part of existing orders. Mark it out of stock instead.",
        };
      }
      if (error.status === 404) return { error: "Product not found." };
      return { error: "Unable to delete this product." };
    }
    throw error;
  }

  revalidateProductPages();
  return { message: "Product deleted." };
}
