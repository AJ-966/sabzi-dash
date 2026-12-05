import { NextResponse } from "next/server";
import { handleApiError, readJson } from "@/lib/api";
import { requireApiAdmin } from "@/lib/authz";
import { createProduct, listProducts } from "@/lib/services/products";
import { createProductSchema, productQuerySchema } from "@/lib/validators";

export async function GET(request: Request) {
  try {
    const searchParams = new URL(request.url).searchParams;
    const filters = productQuerySchema.parse({
      q: searchParams.get("q") ?? undefined,
      category: searchParams.get("category") ?? undefined,
      inStock: searchParams.get("inStock") ?? undefined,
      organic: searchParams.get("organic") ?? undefined,
      sort: searchParams.get("sort") ?? undefined,
      page: searchParams.get("page") ?? undefined,
      limit: searchParams.get("limit") ?? undefined,
    });
    return NextResponse.json(await listProducts(filters));
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const authorization = await requireApiAdmin();
    if (authorization.error) return authorization.error;
    const data = createProductSchema.parse(await readJson(request));
    return NextResponse.json({ data: await createProduct(data) }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
