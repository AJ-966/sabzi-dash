// This is the first check; pages, Server Actions, and Route Handlers re-check on the server.
import { auth } from "@/auth";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const isDashboardPath =
    pathname === "/dashboard" || pathname.startsWith("/dashboard/");
  const isAdminPath = pathname === "/admin" || pathname.startsWith("/admin/");
  const isRiderPath = pathname === "/rider" || pathname.startsWith("/rider/");
  const session = await auth();

  if (!session) {
    if (
      isDashboardPath ||
      isAdminPath ||
      isRiderPath ||
      pathname === "/cart" ||
      pathname === "/checkout"
    ) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  if (
    session.user.role === "RIDER" &&
    !isRiderPath &&
    pathname !== "/403"
  ) {
    return NextResponse.redirect(new URL("/rider", request.url));
  }

  if (pathname === "/login" || pathname === "/register") {
    return NextResponse.redirect(
      new URL(
        session.user.role === "ADMIN"
          ? "/admin"
          : session.user.role === "RIDER"
            ? "/rider"
            : "/dashboard",
        request.url,
      ),
    );
  }

  if (isRiderPath && session.user.role !== "RIDER") {
    return NextResponse.rewrite(new URL("/403", request.url), { status: 403 });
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
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
