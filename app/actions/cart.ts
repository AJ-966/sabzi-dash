"use server";

import { revalidatePath } from "next/cache";
import { requireCustomer } from "@/lib/authz";
import { ApiError } from "@/lib/api";
import { getSafeCallbackUrl } from "@/lib/auth-redirect";
import {
  addCartItem,
  removeCartItem,
  updateCartItem,
} from "@/lib/services/cart";
import {
  addCartItemSchema,
  objectIdSchema,
  updateCartItemSchema,
} from "@/lib/validators";

export interface CartActionState {
  message?: string;
  error?: string;
}

function formString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function revalidateCart() {
  revalidatePath("/cart");
  revalidatePath("/", "layout");
}

export async function addToCartAction(
  currentPath: string,
  _previousState: CartActionState,
  formData: FormData,
): Promise<CartActionState> {
  const session = await requireCustomer(getSafeCallbackUrl(currentPath) ?? "/shop");
  const parsed = addCartItemSchema.safeParse({
    productId: formString(formData, "productId"),
    quantity: Number(formString(formData, "quantity")),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid cart item." };
  }

  try {
    await addCartItem(
      session.user.id,
      parsed.data.productId,
      parsed.data.quantity,
    );
    revalidateCart();
    return { message: "Added to cart" };
  } catch (error) {
    if (error instanceof ApiError) return { error: error.message };
    throw error;
  }
}

export async function updateCartItemAction(
  _previousState: CartActionState,
  formData: FormData,
): Promise<CartActionState> {
  const session = await requireCustomer("/cart");
  const productId = objectIdSchema.safeParse(formString(formData, "productId"));
  const quantity = updateCartItemSchema.safeParse({
    quantity: Number(formString(formData, "quantity")),
  });
  if (!productId.success) {
    return { error: productId.error.issues[0]?.message ?? "Invalid product id." };
  }
  if (!quantity.success) {
    return { error: quantity.error.issues[0]?.message ?? "Invalid quantity." };
  }

  try {
    await updateCartItem(session.user.id, productId.data, quantity.data.quantity);
    revalidateCart();
    return { message: "Cart updated." };
  } catch (error) {
    if (error instanceof ApiError) return { error: error.message };
    throw error;
  }
}

export async function removeCartItemAction(formData: FormData): Promise<void> {
  const session = await requireCustomer("/cart");
  const productId = objectIdSchema.safeParse(formString(formData, "productId"));
  if (!productId.success) {
    throw new Error(productId.error.issues[0]?.message ?? "Invalid product id.");
  }

  await removeCartItem(session.user.id, productId.data);
  revalidateCart();
}
