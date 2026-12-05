import { NextResponse } from "next/server";
import { handleApiError } from "@/lib/api";
import { requireApiAdmin } from "@/lib/authz";
import { getAdminStats } from "@/lib/services/stats";

export async function GET() {
  try {
    const authorization = await requireApiAdmin();
    if (authorization.error) return authorization.error;
    return NextResponse.json(await getAdminStats());
  } catch (error) {
    return handleApiError(error);
  }
}
