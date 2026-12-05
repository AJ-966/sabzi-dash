import { NextResponse } from "next/server";
import { handleApiError, readJson } from "@/lib/api";
import { requireApiAdmin } from "@/lib/authz";
import { resetRiderPassword } from "@/lib/services/riders";
import { objectIdSchema, resetRiderPasswordSchema } from "@/lib/validators";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const authorization = await requireApiAdmin();
    if (authorization.error) return authorization.error;
    const { id } = await params;
    const validId = objectIdSchema.parse(id);
    const data = resetRiderPasswordSchema.parse(await readJson(request));
    return NextResponse.json({
      data: await resetRiderPassword(validId, data),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
