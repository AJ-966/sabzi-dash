import { NextResponse } from "next/server";
import { handleApiError, readJson } from "@/lib/api";
import { requireApiAdmin } from "@/lib/authz";
import { createRider, listRiders } from "@/lib/services/riders";
import { createRiderSchema } from "@/lib/validators";

export async function GET() {
  try {
    const authorization = await requireApiAdmin();
    if (authorization.error) return authorization.error;
    return NextResponse.json({ data: await listRiders() });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const authorization = await requireApiAdmin();
    if (authorization.error) return authorization.error;
    const data = createRiderSchema.parse(await readJson(request));
    return NextResponse.json({ data: await createRider(data) }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
