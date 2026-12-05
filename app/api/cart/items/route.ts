import { NextResponse } from "next/server";
import { handleApiError, readJson } from "@/lib/api";
import { requireApiCustomer } from "@/lib/authz";
import { addCartItem } from "@/lib/services/cart";
import { addCartItemSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const authorization = await requireApiCustomer();
    if (authorization.error) return authorization.error;
    const { productId, quantity } = addCartItemSchema.parse(await readJson(request));
    const cart = await addCartItem(
      authorization.session.user.id,
      productId,
      quantity,
    );
    return NextResponse.json(cart, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
