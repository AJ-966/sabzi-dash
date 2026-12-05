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

  const order = await prisma.order.findUnique({
    where: { id },
    select: { id: true, customerId: true, riderId: true, status: true },
  });
  if (!order) throw new ApiError("Order not found", 404);

  const customerCanCancel =
    actor.role === "CUSTOMER" &&
    order.customerId === actor.id &&
    order.status === "PENDING" &&
    nextStatus === "CANCELLED";
  const assignedRiderCanChange =
    actor.role === "RIDER" &&
    order.riderId === actor.id &&
    getAllowedOrderTransitions(order.status).includes(nextStatus);
  if (!customerCanCancel && !assignedRiderCanChange) {
    if (
      (actor.role === "CUSTOMER" && order.customerId !== actor.id) ||
      (actor.role === "RIDER" && order.riderId !== actor.id)
    ) {
      throw new ApiError("Forbidden", 403);
    }
    throw new ApiError(
      `Cannot change order status from ${order.status} to ${nextStatus}`,
      400,
    );
  }

  return prisma.order.update({
    where: { id },
    data: { status: nextStatus },
    select: orderWithItemsSelect,
  });
}
