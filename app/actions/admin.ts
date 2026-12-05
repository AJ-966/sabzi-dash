"use server";

import { signOut } from "@/auth";
import { requireAdmin } from "@/lib/authz";

export async function adminLogoutAction() {
  await requireAdmin();
  await signOut({ redirectTo: "/" });
}
