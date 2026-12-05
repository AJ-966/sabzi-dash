"use server";

import { revalidatePath } from "next/cache";
import { ApiError } from "@/lib/api";
import { requireRider } from "@/lib/authz";
import {
  advanceOrder,
  claimOrder,
} from "@/lib/services/orders";
import {
  objectIdSchema,
  riderAdvanceOrderSchema,
} from "@/lib/validators";

export interface RiderActionState {
  error?: string;
}

function formString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function actionError(error: unknown): RiderActionState {
  if (error instanceof ApiError) return { error: error.message };
  throw error;
}

export async function claimOrderAction(
  _previousState: RiderActionState,
  formData: FormData,
): Promise<RiderActionState> {
  const session = await requireRider("/rider");
  const id = objectIdSchema.safeParse(formString(formData, "orderId"));
  if (!id.success) {
    return { error: id.error.issues[0]?.message ?? "Invalid order." };
  }

  try {
    await claimOrder(session.user.id, id.data);
    revalidatePath("/rider");
    return {};
  } catch (error) {
    return actionError(error);
  }
}

export async function advanceOrderAction(
  _previousState: RiderActionState,
  formData: FormData,
): Promise<RiderActionState> {
  const session = await requireRider("/rider");
  const parsed = riderAdvanceOrderSchema.safeParse({
    orderId: formString(formData, "orderId"),
    nextStatus: formString(formData, "nextStatus"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid order update." };
  }

  try {
    await advanceOrder(
      session.user.id,
      parsed.data.orderId,
      parsed.data.nextStatus,
    );
    revalidatePath("/rider");
    return {};
  } catch (error) {
    return actionError(error);
  }
}

export async function cancelDeliveryAction(
  _previousState: RiderActionState,
  formData: FormData,
): Promise<RiderActionState> {
  const session = await requireRider("/rider");
  const id = objectIdSchema.safeParse(formString(formData, "orderId"));
  if (!id.success) {
    return { error: id.error.issues[0]?.message ?? "Invalid order." };
  }

  try {
    await advanceOrder(session.user.id, id.data, "CANCELLED");
    revalidatePath("/rider");
    return {};
  } catch (error) {
    return actionError(error);
  }
}
