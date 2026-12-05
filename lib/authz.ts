import { NextResponse } from "next/server";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

export async function getSession() {
  return auth();
}

function roleHome(role: "CUSTOMER" | "ADMIN" | "RIDER") {
  if (role === "ADMIN") return "/admin";
  if (role === "RIDER") return "/rider";
  return "/dashboard";
}

export async function requireCustomer(currentPath = "/") {
  const session = await getSession();
  if (!session) {
    redirect(`/login?callbackUrl=${encodeURIComponent(currentPath)}`);
  }
  if (session.user.role !== "CUSTOMER") redirect(roleHome(session.user.role));
  return session;
}

export async function requireRider(currentPath = "/") {
  const session = await getSession();
  if (!session) {
    redirect(`/login?callbackUrl=${encodeURIComponent(currentPath)}`);
  }
  if (session.user.role !== "RIDER") redirect(roleHome(session.user.role));
  return session;
}

export async function requireAdmin(currentPath = "/") {
  const session = await getSession();
  if (!session) {
    redirect(`/login?callbackUrl=${encodeURIComponent(currentPath)}`);
  }
  if (session.user.role !== "ADMIN") redirect(roleHome(session.user.role));
  return session;
}

type ApiAuthorization =
  | { session: NonNullable<Awaited<ReturnType<typeof getSession>>>; error?: never }
  | { error: NextResponse; session?: never };

export async function requireApiUser(): Promise<ApiAuthorization> {
  const session = await getSession();
  if (!session) {
    return {
      error: NextResponse.json({ error: "Not logged in" }, { status: 401 }),
    };
  }
  return { session };
}

export async function requireApiAdmin(): Promise<ApiAuthorization> {
  const result = await requireApiUser();
  if (result.error) return result;
  if (result.session.user.role !== "ADMIN") {
    return {
      error: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }
  return result;
}

export async function requireApiCustomer(): Promise<ApiAuthorization> {
  const result = await requireApiUser();
  if (result.error) return result;
  if (result.session.user.role !== "CUSTOMER") {
    return {
      error: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }
  return result;
}

export async function requireApiRider(): Promise<ApiAuthorization> {
  const result = await requireApiUser();
  if (result.error) return result;
  if (result.session.user.role !== "RIDER") {
    return {
      error: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }
  return result;
}
