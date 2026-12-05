"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api";
import { requireCustomer } from "@/lib/authz";
import { checkout, updateOrderStatus } from "@/lib/services/orders";
import { checkoutSchema, objectIdSchema } from "@/lib/validators";

export interface OrderActionState {
  error?: string;
  fieldErrors?: Partial<Record<
    "fullName" | "phone" | "address" | "city" | "deliveryNotes" | "paymentMethod",
    string
  >>;
}

function formString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function placeOrderAction(
  _previousState: OrderActionState,
  formData: FormData,
): Promise<OrderActionState> {
  const session = await requireCustomer("/checkout");
  const parsed = checkoutSchema.safeParse({
    fullName: formString(formData, "fullName"),
    phone: formString(formData, "phone"),
    address: formString(formData, "address"),
    city: formString(formData, "city"),
    deliveryNotes: formString(formData, "deliveryNotes"),
    paymentMethod: formString(formData, "paymentMethod"),
  });

  if (!parsed.success) {
    const fieldErrors: NonNullable<OrderActionState["fieldErrors"]> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === "fullName" && !fieldErrors.fullName) fieldErrors.fullName = issue.message;
      if (field === "phone" && !fieldErrors.phone) fieldErrors.phone = issue.message;
      if (field === "address" && !fieldErrors.address) fieldErrors.address = issue.message;
      if (field === "city" && !fieldErrors.city) fieldErrors.city = issue.message;
      if (field === "deliveryNotes" && !fieldErrors.deliveryNotes) fieldErrors.deliveryNotes = issue.message;
      if (field === "paymentMethod" && !fieldErrors.paymentMethod) fieldErrors.paymentMethod = issue.message;
    }
    return { fieldErrors };
  }

  let order: Awaited<ReturnType<typeof checkout>>;
  try {
    order = await checkout(session.user.id, parsed.data);
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.message === "Cart is empty") redirect("/cart");
      return { error: error.message };
    }
    throw error;
  }

  revalidatePath("/cart");
  revalidatePath("/", "layout");
  redirect(`/dashboard/orders/${order.id}?placed=1`);
}

export async function cancelOrderAction(
  _previousState: OrderActionState,
  formData: FormData,
): Promise<OrderActionState> {
  const session = await requireCustomer("/dashboard");
  const id = objectIdSchema.safeParse(formString(formData, "orderId"));
  if (!id.success) {
    return { error: id.error.issues[0]?.message ?? "Invalid order." };
  }

  try {
    await updateOrderStatus(
      id.data,
      { id: session.user.id, role: "CUSTOMER" },
      "CANCELLED",
    );
    revalidatePath("/dashboard");
    revalidatePath(`/dashboard/orders/${id.data}`);
    return {};
  } catch (error) {
    if (error instanceof ApiError) return { error: error.message };
    throw error;
  }
}
