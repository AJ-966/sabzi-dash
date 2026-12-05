import { NextResponse } from "next/server";
import { handleApiError, readJson } from "@/lib/api";
import { requireApiCustomer } from "@/lib/authz";
import { removeCartItem, updateCartItem } from "@/lib/services/cart";
import {
  objectIdSchema,
  updateCartItemSchema,
} from "@/lib/validators";

type RouteContext = { params: Promise<{ productId: string }> };

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const authorization = await requireApiCustomer();
    if (authorization.error) return authorization.error;
    const { productId } = await params;
    const validProductId = objectIdSchema.parse(productId);
    const { quantity } = updateCartItemSchema.parse(await readJson(request));
    await updateCartItem(
      authorization.session.user.id,
      validProductId,
      quantity,
    );
    return NextResponse.json({ success: true });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    const authorization = await requireApiCustomer();
    if (authorization.error) return authorization.error;
    const { productId } = await params;
    const validProductId = objectIdSchema.parse(productId);
    await removeCartItem(authorization.session.user.id, validProductId);
    return NextResponse.json({ success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
