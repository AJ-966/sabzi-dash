import { NextResponse } from "next/server";
import { handleApiError } from "@/lib/api";
import { requireApiRider } from "@/lib/authz";
import { getRiderMe } from "@/lib/services/riders";

export async function GET() {
  try {
    const authorization = await requireApiRider();
    if (authorization.error) return authorization.error;
    const rider = await getRiderMe(authorization.session.user.id);
    if (!rider) {
      return NextResponse.json({ error: "Rider not found" }, { status: 404 });
    }
    return NextResponse.json(rider);
  } catch (error) {
    return handleApiError(error);
  }
}
