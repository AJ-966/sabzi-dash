import { NextResponse } from "next/server";
import { handleApiError, readJson } from "@/lib/api";
import { requireApiAdmin } from "@/lib/authz";
import {
  deleteProduct,
  getProduct,
  updateProduct,
} from "@/lib/services/products";
import { objectIdSchema, updateProductSchema } from "@/lib/validators";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const validId = objectIdSchema.parse(id);
    const product = await getProduct(validId);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ data: product });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const authorization = await requireApiAdmin();
    if (authorization.error) return authorization.error;
    const { id } = await params;
    const validId = objectIdSchema.parse(id);
    const data = updateProductSchema.parse(await readJson(request));
    return NextResponse.json({
      data: await updateProduct(validId, data),
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    const authorization = await requireApiAdmin();
    if (authorization.error) return authorization.error;
    const { id } = await params;
    const validId = objectIdSchema.parse(id);
    return NextResponse.json({ data: await deleteProduct(validId) });
  } catch (error) {
    return handleApiError(error);
  }
}
