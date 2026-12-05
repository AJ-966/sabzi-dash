// This is the first check; pages, Server Actions, and Route Handlers re-check on the server.
import { auth } from "@/auth";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const isDashboardPath =
    pathname === "/dashboard" || pathname.startsWith("/dashboard/");
  const isAdminPath = pathname === "/admin" || pathname.startsWith("/admin/");
  const session = await auth();

  if (!session) {
    if (
      isDashboardPath ||
      isAdminPath ||
      pathname === "/cart" ||
      pathname === "/checkout"
    ) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  if (pathname === "/login" || pathname === "/register") {
    return NextResponse.redirect(
      new URL(session.user.role === "ADMIN" ? "/admin" : "/dashboard", request.url),
    );
  }

  if (isAdminPath && session.user.role !== "ADMIN") {
    return NextResponse.rewrite(new URL("/403", request.url), { status: 403 });
  }

  if (isDashboardPath && session.user.role === "ADMIN") {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/cart",
    "/checkout",
    "/login",
    "/register",
  ],
};
