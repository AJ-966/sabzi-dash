"use server";

import bcrypt from "bcryptjs";
import { Prisma } from "@prisma/client";
import { redirect } from "next/navigation";
import { signIn } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getSafeCallbackUrl } from "@/lib/auth-redirect";
import { registerSchema } from "@/lib/validators";

function formString(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export interface RegisterState {
  error?: string;
  fieldErrors?: Partial<
    Record<"name" | "email" | "phone" | "password" | "confirmPassword", string>
  >;
}

export async function registerAction(
  _previousState: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  const parsed = registerSchema.safeParse({
    name: formString(formData, "name"),
    email: formString(formData, "email"),
    phone: formString(formData, "phone"),
    password: formString(formData, "password"),
    confirmPassword: formString(formData, "confirmPassword"),
  });

  if (!parsed.success) {
    const fieldErrors: RegisterState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === "name" || field === "email" || field === "phone" ||
          field === "password" || field === "confirmPassword") {
        fieldErrors[field] ??= issue.message;
      }
    }
    return { fieldErrors };
  }

  const { name, email, phone, password } = parsed.data;
  try {
    const [existingCustomer, existingAdmin, existingRider] = await Promise.all([
      prisma.customer.findUnique({ where: { email }, select: { id: true } }),
      prisma.admin.findUnique({ where: { email }, select: { id: true } }),
      prisma.rider.findUnique({ where: { email }, select: { id: true } }),
    ]);

    if (existingCustomer || existingAdmin || existingRider) {
      return { error: "An account with this email already exists." };
    }

    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.customer.create({
      data: {
        name,
        email,
        ...(phone ? { phone } : {}),
        passwordHash,
      },
      select: { id: true },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return { error: "An account with this email already exists." };
    }

    console.error("Registration failed");
    return { error: "Unable to create your account right now. Please try again." };
  }

  const callbackUrl = getSafeCallbackUrl(formData.get("callbackUrl"));
  await signIn("credentials", {
    email,
    password,
    redirect: false,
  });
  redirect(callbackUrl ?? "/dashboard");
}
