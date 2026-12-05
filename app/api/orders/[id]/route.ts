import { NextResponse } from "next/server";
import { handleApiError, readJson } from "@/lib/api";
import { requireApiUser } from "@/lib/authz";
import {
  getOrder,
  getRiderOrderForRider,
  getRiderOrderAccess,
  updateOrderStatus,
} from "@/lib/services/orders";
import {
  objectIdSchema,
  updateOrderStatusSchema,
} from "@/lib/validators";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  try {
    const authorization = await requireApiUser();
    if (authorization.error) return authorization.error;
    const { id } = await params;
    const validId = objectIdSchema.parse(id);
    if (authorization.session.user.role === "RIDER") {
      const order = await getRiderOrderForRider(
        validId,
        authorization.session.user.id,
      );
      if (order) return NextResponse.json(order);
      if (!(await getRiderOrderAccess(validId))) {
        return NextResponse.json({ error: "Order not found" }, { status: 404 });
      }
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const order = await getOrder(validId);
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    if (
      authorization.session.user.role !== "ADMIN" &&
      order.customerId !== authorization.session.user.id
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    return NextResponse.json(order);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const authorization = await requireApiUser();
    if (authorization.error) return authorization.error;
    if (authorization.session.user.role === "ADMIN") {
      return NextResponse.json(
        { error: "Only riders can change order status" },
        { status: 403 },
      );
    }
    const { id } = await params;
    const validId = objectIdSchema.parse(id);
    const { status } = updateOrderStatusSchema.parse(await readJson(request));
    const order = await updateOrderStatus(
      validId,
      {
        id: authorization.session.user.id,
        role: authorization.session.user.role,
      },
      status,
    );
    return NextResponse.json(order);
  } catch (error) {
    return handleApiError(error);
  }
}
