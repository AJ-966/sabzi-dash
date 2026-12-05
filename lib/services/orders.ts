import { OrderStatus, Prisma } from "@prisma/client";
import type { z } from "zod";
import { ApiError } from "@/lib/api";
import { calculateTotals } from "@/lib/pricing";
import { getAllowedOrderTransitions } from "@/lib/order-status";
import { prisma } from "@/lib/prisma";
import type {
  checkoutSchema,
  orderListQuerySchema,
} from "@/lib/validators";

type CheckoutInput = z.infer<typeof checkoutSchema>;
type OrderFilters = z.infer<typeof orderListQuerySchema>;

export const unassignedOrderWhere = {
  OR: [{ riderId: null }, { riderId: { isSet: false } }],
} satisfies Prisma.OrderWhereInput;

export const orderWithItemsSelect = {
  id: true,
  orderNumber: true,
  status: true,
  customerId: true,
  fullName: true,
  phone: true,
  address: true,
  city: true,
  deliveryNotes: true,
  paymentMethod: true,
  subtotal: true,
  deliveryFee: true,
  total: true,
  placedAt: true,
  createdAt: true,
  items: {
    select: {
      id: true,
      productId: true,
      quantity: true,
      unitPrice: true,
      product: { select: { name: true, image: true } },
    },
  },
} satisfies Prisma.OrderSelect;

export const adminOrderWithItemsSelect = {
  ...orderWithItemsSelect,
  customer: { select: { id: true, name: true, email: true } },
  rider: { select: { id: true, name: true } },
} satisfies Prisma.OrderSelect;

const riderOrderSelect = {
  id: true,
  orderNumber: true,
  status: true,
  riderId: true,
  fullName: true,
  phone: true,
  address: true,
  city: true,
  deliveryNotes: true,
  total: true,
  placedAt: true,
  createdAt: true,
  customer: { select: { name: true } },
  items: {
    select: {
      quantity: true,
      product: { select: { name: true, image: true } },
    },
  },
} satisfies Prisma.OrderSelect;

type RiderOrderRecord = Prisma.OrderGetPayload<{
  select: typeof riderOrderSelect;
}>;

function toRiderOrder(order: RiderOrderRecord) {
  return {
    id: order.id,
    orderNumber: order.orderNumber,
    status: order.status,
    total: order.total,
    customerName: order.fullName ?? order.customer.name,
    phone: order.phone,
    address: order.address,
    city: order.city,
    deliveryNotes: order.deliveryNotes,
    placedAt: order.placedAt,
    createdAt: order.createdAt,
    items: order.items.map((item) => ({
      name: item.product.name,
      image: item.product.image,
      quantity: item.quantity,
    })),
  };
}

export async function checkout(customerId: string, data: CheckoutInput) {
  return prisma.$transaction(async (transaction) => {
    const cart = await transaction.order.findFirst({
      where: { customerId, status: "CART" },
      select: {
        id: true,
        items: { select: { productId: true, quantity: true } },
      },
    });
    if (!cart?.items.length) throw new ApiError("Cart is empty", 400);

    const products = await transaction.product.findMany({
      where: { id: { in: cart.items.map((item) => item.productId) } },
      select: { id: true, name: true, image: true, price: true, inStock: true },
    });
    const productsById = new Map(products.map((product) => [product.id, product]));
    const unavailableItem = cart.items.find(
      (item) => !productsById.get(item.productId)?.inStock,
    );
    if (unavailableItem) {
      throw new ApiError("Cart contains an out-of-stock product", 400);
    }

    const subtotal = cart.items.reduce((sum, item) => {
      const product = productsById.get(item.productId);
      if (!product) throw new ApiError("A cart product no longer exists", 400);
      return sum + product.price * item.quantity;
    }, 0);
    const totals = calculateTotals(subtotal);

    for (const item of cart.items) {
      const product = productsById.get(item.productId);
      if (!product) throw new ApiError("A cart product no longer exists", 400);
      await transaction.orderItem.update({
        where: {
          orderId_productId: { orderId: cart.id, productId: item.productId },
        },
        data: { unitPrice: product.price },
      });
    }

    return transaction.order.update({
      where: { id: cart.id },
      data: {
        ...data,
        ...totals,
        status: "PENDING",
        riderId: null,
        placedAt: new Date(),
      },
      select: orderWithItemsSelect,
    });
  });
}

export async function listOrders(
  customerId: string | undefined,
  filters: OrderFilters,
) {
  const where: Prisma.OrderWhereInput = {
    ...(customerId ? { customerId } : {}),
    status: filters.status ?? { not: OrderStatus.CART },
  };
  const skip = (filters.page - 1) * filters.limit;
  const [data, total] = await Promise.all([
    prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: filters.limit,
      select: orderWithItemsSelect,
    }),
    prisma.order.count({ where }),
  ]);
  return {
    data,
    page: filters.page,
    limit: filters.limit,
    total,
    totalPages: Math.ceil(total / filters.limit),
  };
}

export async function listRiderOrders(
  riderId: string,
  filters: OrderFilters,
) {
  const where: Prisma.OrderWhereInput = {
    OR: [
      { AND: [unassignedOrderWhere, { status: "PENDING" }] },
      { riderId },
    ],
    status: filters.status ?? { not: OrderStatus.CART },
  };
  const skip = (filters.page - 1) * filters.limit;
  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: filters.limit,
      select: riderOrderSelect,
    }),
    prisma.order.count({ where }),
  ]);
  return {
    data: orders.map(toRiderOrder),
    page: filters.page,
    limit: filters.limit,
    total,
    totalPages: Math.ceil(total / filters.limit),
  };
}

export async function getRiderDashboardData(riderId: string) {
  const [rider, available, activeOrders, active, delivered, history] =
    await Promise.all([
      prisma.rider.findUnique({
        where: { id: riderId },
        select: { name: true, totalOrders: true },
      }),
      prisma.order.findMany({
        where: { ...unassignedOrderWhere, status: "PENDING" },
        orderBy: [{ placedAt: "asc" }, { createdAt: "asc" }],
        select: riderOrderSelect,
      }),
      prisma.order.findMany({
        where: {
          riderId,
          status: { in: ["CONFIRMED", "OUT_FOR_DELIVERY"] },
        },
        orderBy: [{ placedAt: "asc" }, { createdAt: "asc" }],
        select: riderOrderSelect,
      }),
      prisma.order.count({
        where: {
          riderId,
          status: { in: ["CONFIRMED", "OUT_FOR_DELIVERY"] },
        },
      }),
      prisma.order.count({ where: { riderId, status: "DELIVERED" } }),
      prisma.order.findMany({
        where: { riderId, status: { in: ["DELIVERED", "CANCELLED"] } },
        orderBy: [{ placedAt: "desc" }, { createdAt: "desc" }],
        take: 10,
        select: riderOrderSelect,
      }),
    ]);

  if (!rider) throw new ApiError("Rider not found", 404);
  return {
    rider,
    available: available.map(toRiderOrder),
    activeOrders: activeOrders.map(toRiderOrder),
    active,
    delivered,
    history: history.map(toRiderOrder),
  };
}

export async function listAdminOrders(filters: OrderFilters) {
  const where: Prisma.OrderWhereInput = {
    status: filters.status ?? { not: OrderStatus.CART },
  };
  const skip = (filters.page - 1) * filters.limit;
  const [data, total] = await Promise.all([
    prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: filters.limit,
      select: adminOrderWithItemsSelect,
    }),
    prisma.order.count({ where }),
  ]);
  return {
    data,
    page: filters.page,
    limit: filters.limit,
    total,
    totalPages: Math.ceil(total / filters.limit),
  };
}

export async function getAdminOrder(id: string) {
  return prisma.order.findUnique({
    where: { id },
    select: adminOrderWithItemsSelect,
  });
}

export async function listCustomerOrders(customerId: string) {
  return prisma.order.findMany({
    where: { customerId, status: { not: OrderStatus.CART } },
    orderBy: { createdAt: "desc" },
    select: orderWithItemsSelect,
  });
}

export async function getOrder(id: string) {
  return prisma.order.findUnique({
    where: { id },
    select: orderWithItemsSelect,
  });
}

export async function getRiderOrderAccess(id: string) {
  return prisma.order.findUnique({
    where: { id },
    select: { riderId: true, status: true },
  });
}

export async function getRiderOrderForRider(id: string, riderId: string) {
  const order = await prisma.order.findFirst({
    where: {
      id,
      OR: [
        { riderId },
        { AND: [unassignedOrderWhere, { status: "PENDING" }] },
      ],
    },
    select: riderOrderSelect,
  });
  return order ? toRiderOrder(order) : null;
}

export async function getCustomerOrder(id: string, customerId: string) {
  return prisma.order.findFirst({
    where: { id, customerId },
    select: orderWithItemsSelect,
  });
}

export async function updateOrderStatus(
  id: string,
  actor: { id: string; role: "CUSTOMER" | "ADMIN" | "RIDER" },
  nextStatus: OrderStatus,
) {
  if (actor.role === "ADMIN") {
    throw new ApiError("Only riders can change order status", 403);
  }

  if (actor.role === "RIDER") {
    const order = await prisma.order.findUnique({
      where: { id },
      select: { riderId: true, status: true },
    });
    if (!order) throw new ApiError("Order not found", 404);
    if (order.riderId && order.riderId !== actor.id) {
      throw new ApiError("Forbidden", 403);
    }
    if (
      nextStatus === "CONFIRMED" &&
      order.status === "PENDING" &&
      !order.riderId
    ) {
      return claimOrder(actor.id, id);
    }
    return advanceOrder(actor.id, id, nextStatus);
  }

  const order = await prisma.order.findUnique({
    where: { id },
    select: { id: true, customerId: true, status: true },
  });
  if (!order) throw new ApiError("Order not found", 404);

  const customerCanCancel =
    actor.role === "CUSTOMER" &&
    order.customerId === actor.id &&
    order.status === "PENDING" &&
    nextStatus === "CANCELLED";
  if (!customerCanCancel) {
    if (order.customerId !== actor.id) throw new ApiError("Forbidden", 403);
    throw new ApiError(
      `Cannot change order status from ${order.status} to ${nextStatus}`,
      400,
    );
  }

  const updated = await prisma.order.updateMany({
    where: { id, customerId: actor.id, status: "PENDING" },
    data: { status: "CANCELLED" },
  });
  if (updated.count === 0) {
    throw new ApiError("Order status changed before it could be cancelled", 400);
  }
  return getOrder(id);
}

export async function claimOrder(riderId: string, orderId: string) {
  return prisma.$transaction(async (transaction) => {
    const updated = await transaction.order.updateMany({
      where: {
        id: orderId,
        status: "PENDING",
        ...unassignedOrderWhere,
      },
      data: { status: "CONFIRMED", riderId },
    });
    if (updated.count === 0) {
      throw new ApiError(
        "This order was already taken or is no longer available",
        409,
      );
    }
    await transaction.rider.update({
      where: { id: riderId },
      data: { totalOrders: { increment: 1 } },
    });
    const order = await transaction.order.findUnique({
      where: { id: orderId },
      select: riderOrderSelect,
    });
    if (!order) throw new ApiError("Order not found", 404);
    return toRiderOrder(order);
  });
}

export async function advanceOrder(
  riderId: string,
  orderId: string,
  nextStatus: OrderStatus,
) {
  return prisma.$transaction(async (transaction) => {
    const order = await transaction.order.findUnique({
      where: { id: orderId },
      select: { riderId: true, status: true },
    });
    if (!order) throw new ApiError("Order not found", 404);
    if (order.riderId !== riderId) throw new ApiError("Forbidden", 403);
    const riderCanMakeTransition =
      order.status !== "PENDING" &&
      getAllowedOrderTransitions(order.status).includes(nextStatus);
    if (!riderCanMakeTransition) {
      throw new ApiError(
        `Cannot change order status from ${order.status} to ${nextStatus}`,
        400,
      );
    }

    const updated = await transaction.order.updateMany({
      where: {
        id: orderId,
        riderId,
        status: order.status,
      },
      data: { status: nextStatus },
    });
    if (updated.count === 0) {
      throw new ApiError("Order status changed before this update", 400);
    }

    const updatedOrder = await transaction.order.findUnique({
      where: { id: orderId },
      select: riderOrderSelect,
    });
    if (!updatedOrder) throw new ApiError("Order not found", 404);
    return toRiderOrder(updatedOrder);
  });
}
