"use server";

import { revalidatePath } from "next/cache";
import { ApiError } from "@/lib/api";
import { requireRider } from "@/lib/authz";
import { updateOrderStatus } from "@/lib/services/orders";
import {
  objectIdSchema,
  updateOrderStatusSchema,
} from "@/lib/validators";

export interface OrderStatusActionState {
  error?: string;
  message?: string;
}

function formString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function updateOrderStatusAction(
  _previousState: OrderStatusActionState,
  formData: FormData,
): Promise<OrderStatusActionState> {
  const session = await requireRider();
  const id = objectIdSchema.safeParse(formString(formData, "orderId"));
  if (!id.success) return { error: "Invalid order id." };

  const status = updateOrderStatusSchema.safeParse({
    status: formString(formData, "status"),
  });
  if (!status.success) {
    return { error: status.error.issues[0]?.message ?? "Invalid order status." };
  }

  try {
    await updateOrderStatus(
      id.data,
      { id: session.user.id, role: "RIDER" },
      status.data.status,
    );
  } catch (error) {
    if (error instanceof ApiError) return { error: error.message };
    throw error;
  }

  revalidatePath("/rider");
  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/orders/${id.data}`);
  return { message: "Order status updated." };
}
