import { NextResponse } from "next/server";
import { handleApiError } from "@/lib/api";
import { requireApiCustomer } from "@/lib/authz";
import { getCart } from "@/lib/services/cart";

export async function GET() {
  try {
    const authorization = await requireApiCustomer();
    if (authorization.error) return authorization.error;
    return NextResponse.json(await getCart(authorization.session.user.id));
  } catch (error) {
    return handleApiError(error);
  }
}
