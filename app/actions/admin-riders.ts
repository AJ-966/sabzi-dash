"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api";
import { requireAdmin } from "@/lib/authz";
import { createRider, resetRiderPassword } from "@/lib/services/riders";
import {
  createRiderFormSchema,
  objectIdSchema,
  resetRiderPasswordFormSchema,
} from "@/lib/validators";
import type { ZodIssue } from "zod";

export interface RiderActionState {
  error?: string;
  message?: string;
  fieldErrors?: Partial<Record<
    "name" | "email" | "password" | "confirmPassword",
    string
  >>;
}

function formString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function fieldErrors(issues: readonly ZodIssue[]): RiderActionState["fieldErrors"] {
  const errors: NonNullable<RiderActionState["fieldErrors"]> = {};
  for (const issue of issues) {
    const field = issue.path[0];
    if (
      (field === "name" || field === "email" || field === "password" ||
        field === "confirmPassword") &&
      !errors[field]
    ) {
      errors[field] = issue.message;
    }
  }
  return errors;
}

export async function createRiderAction(
  _previousState: RiderActionState,
  formData: FormData,
): Promise<RiderActionState> {
  await requireAdmin();
  const parsed = createRiderFormSchema.safeParse({
    name: formString(formData, "name"),
    email: formString(formData, "email"),
    password: formString(formData, "password"),
    confirmPassword: formString(formData, "confirmPassword"),
  });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error.issues) };

  try {
    await createRider(parsed.data);
  } catch (error) {
    if (error instanceof ApiError) return { error: error.message };
    throw error;
  }

  revalidatePath("/admin");
  revalidatePath("/admin/riders");
  redirect("/admin/riders?created=1");
}

export async function resetRiderPasswordAction(
  _previousState: RiderActionState,
  formData: FormData,
): Promise<RiderActionState> {
  await requireAdmin();
  const id = objectIdSchema.safeParse(formString(formData, "riderId"));
  if (!id.success) return { error: "Invalid rider id." };

  const parsed = resetRiderPasswordFormSchema.safeParse({
    password: formString(formData, "password"),
    confirmPassword: formString(formData, "confirmPassword"),
  });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error.issues) };

  try {
    await resetRiderPassword(id.data, parsed.data);
  } catch (error) {
    if (error instanceof ApiError) return { error: error.message };
    throw error;
  }

  revalidatePath("/admin/riders");
  return { message: "Password reset successfully." };
}
