import { NextResponse } from "next/server";
import { handleApiError, readJson } from "@/lib/api";
import { requireApiCustomer, requireApiUser } from "@/lib/authz";
import {
  checkout,
  listOrders,
  listRiderOrders,
} from "@/lib/services/orders";
import {
  checkoutSchema,
  orderListQuerySchema,
} from "@/lib/validators";

export async function GET(request: Request) {
  try {
    const authorization = await requireApiUser();
    if (authorization.error) return authorization.error;
    const searchParams = new URL(request.url).searchParams;
    const filters = orderListQuerySchema.parse({
      status: searchParams.get("status") ?? undefined,
      page: searchParams.get("page") ?? undefined,
      limit: searchParams.get("limit") ?? undefined,
    });
    return NextResponse.json(
      authorization.session.user.role === "RIDER"
        ? await listRiderOrders(authorization.session.user.id, filters)
        : await listOrders(
            authorization.session.user.role === "ADMIN"
              ? undefined
              : authorization.session.user.id,
            filters,
          ),
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const authorization = await requireApiCustomer();
    if (authorization.error) return authorization.error;
    const data = checkoutSchema.parse(await readJson(request));
    return NextResponse.json(
      await checkout(authorization.session.user.id, data),
      { status: 201 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
