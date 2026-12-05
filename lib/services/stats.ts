import { OrderStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { orderWithItemsSelect } from "@/lib/services/orders";

const statuses = [
  "CART",
  "PENDING",
  "CONFIRMED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
] as const;

export async function getAdminStats() {
  const revenueStatuses: OrderStatus[] = [
    "CONFIRMED",
    "OUT_FOR_DELIVERY",
    "DELIVERED",
  ];
  const [
    netRevenueResult,
    deliveredRevenueResult,
    pendingRevenueResult,
    groupedCounts,
    totalCustomers,
    totalProducts,
    recentOrders,
  ] = await Promise.all([
    prisma.order.aggregate({
      where: { status: { in: revenueStatuses } },
      _sum: { total: true },
    }),
    prisma.order.aggregate({
      where: { status: "DELIVERED" },
      _sum: { total: true },
    }),
    prisma.order.aggregate({
      where: { status: "PENDING" },
      _sum: { total: true },
    }),
    prisma.order.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.customer.count(),
    prisma.product.count(),
    prisma.order.findMany({
      where: { status: { not: "CART" } },
      orderBy: { createdAt: "desc" },
      take: 10,
      select: {
        ...orderWithItemsSelect,
        customer: { select: { name: true, email: true } },
      },
    }),
  ]);
  const orderCountsByStatus = Object.fromEntries(
    statuses.map((status) => [
      status,
      groupedCounts.find((group) => group.status === status)?._count._all ?? 0,
    ]),
  );

  return {
    netRevenue: netRevenueResult._sum.total ?? 0,
    deliveredRevenue: deliveredRevenueResult._sum.total ?? 0,
    pendingRevenue: pendingRevenueResult._sum.total ?? 0,
    orderCountsByStatus,
    totalCustomers,
    totalProducts,
    recentOrders,
  };
}
