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
    totalOrders,
    totalCustomers,
    totalProducts,
    recentOrders,
    revenueOrders,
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
    prisma.order.count({ where: { status: { not: "CART" } } }),
    prisma.customer.count(),
    prisma.product.count(),
    prisma.order.findMany({
      where: { status: { not: "CART" } },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        ...orderWithItemsSelect,
        customer: { select: { name: true, email: true } },
      },
    }),
    getRevenueOrdersForLast14Days(),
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
    totalOrders,
    totalCustomers,
    totalProducts,
    recentOrders,
    revenueByDay: revenueOrders,
  };
}

async function getRevenueOrdersForLast14Days() {
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const firstDay = new Date(today);
  firstDay.setUTCDate(firstDay.getUTCDate() - 13);
  const tomorrow = new Date(today);
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);

  const orders = await prisma.order.findMany({
    where: {
      status: { in: ["CONFIRMED", "OUT_FOR_DELIVERY", "DELIVERED"] },
      placedAt: { gte: firstDay, lt: tomorrow },
    },
    select: { placedAt: true, total: true },
  });
  const revenueByDate = new Map<string, number>();

  for (let offset = 0; offset < 14; offset += 1) {
    const date = new Date(firstDay);
    date.setUTCDate(date.getUTCDate() + offset);
    revenueByDate.set(date.toISOString().slice(0, 10), 0);
  }
  for (const order of orders) {
    if (!order.placedAt) continue;
    const key = order.placedAt.toISOString().slice(0, 10);
    revenueByDate.set(key, (revenueByDate.get(key) ?? 0) + (order.total ?? 0));
  }

  return Array.from(revenueByDate, ([date, revenue]) => ({ date, revenue }));
}
