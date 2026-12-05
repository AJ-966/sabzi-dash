import { hash } from "bcryptjs";
import { prisma } from "../lib/prisma";
import { calculateTotals } from "../lib/pricing";
import { generateOrderNumber } from "../lib/order-number";
import { seedProducts } from "./seed-data";

const demoCustomers = [
  {
    name: "Ayesha Khan",
    email: "ayesha@example.com",
    phone: "0301-2345678",
  },
  {
    name: "Hamza Ali",
    email: "hamza@example.com",
    phone: "0302-3456789",
  },
  {
    name: "Sana Ahmed",
    email: "sana@example.com",
    phone: "0303-4567890",
  },
];

const demoRiders = [
  { name: "Bilal Ahmed", email: "rider1@sabzidash.pk" },
  { name: "Usman Tariq", email: "rider2@sabzidash.pk" },
];

type DemoOrderPlan = {
  customerIndex: number;
  status:
    | "PENDING"
    | "CONFIRMED"
    | "OUT_FOR_DELIVERY"
    | "DELIVERED"
    | "CANCELLED";
  daysAgo: number;
  city: "Lahore" | "Karachi" | "Islamabad";
  deliveryNotes?: string;
  items: { productIndex: number; quantity: number }[];
};

const demoOrders = [
  {
    customerIndex: 0,
    status: "PENDING",
    daysAgo: 1,
    city: "Lahore",
    deliveryNotes: "Please call on arrival.",
    items: [
      { productIndex: 0, quantity: 2 },
      { productIndex: 10, quantity: 1 },
    ],
  },
  {
    customerIndex: 1,
    status: "CONFIRMED",
    daysAgo: 3,
    city: "Karachi",
    items: [
      { productIndex: 20, quantity: 1 },
      { productIndex: 21, quantity: 1 },
      { productIndex: 22, quantity: 2 },
    ],
  },
  {
    customerIndex: 2,
    status: "DELIVERED",
    daysAgo: 5,
    city: "Islamabad",
    items: [
      { productIndex: 5, quantity: 2 },
      { productIndex: 11, quantity: 1 },
    ],
  },
  {
    customerIndex: 0,
    status: "DELIVERED",
    daysAgo: 7,
    city: "Lahore",
    items: [
      { productIndex: 1, quantity: 2 },
      { productIndex: 17, quantity: 1 },
    ],
  },
  {
    customerIndex: 1,
    status: "OUT_FOR_DELIVERY",
    daysAgo: 9,
    city: "Karachi",
    deliveryNotes: "Leave with the building reception.",
    items: [
      { productIndex: 6, quantity: 2 },
      { productIndex: 12, quantity: 1 },
      { productIndex: 15, quantity: 3 },
    ],
  },
  {
    customerIndex: 2,
    status: "CANCELLED",
    daysAgo: 11,
    city: "Islamabad",
    items: [
      { productIndex: 18, quantity: 1 },
      { productIndex: 19, quantity: 1 },
    ],
  },
  {
    customerIndex: 0,
    status: "DELIVERED",
    daysAgo: 14,
    city: "Lahore",
    items: [
      { productIndex: 2, quantity: 2 },
      { productIndex: 13, quantity: 1 },
      { productIndex: 23, quantity: 1 },
    ],
  },
  {
    customerIndex: 1,
    status: "CONFIRMED",
    daysAgo: 16,
    city: "Karachi",
    items: [
      { productIndex: 3, quantity: 2 },
      { productIndex: 9, quantity: 1 },
    ],
  },
  {
    customerIndex: 2,
    status: "DELIVERED",
    daysAgo: 19,
    city: "Islamabad",
    items: [
      { productIndex: 10, quantity: 2 },
      { productIndex: 14, quantity: 1 },
    ],
  },
  {
    customerIndex: 0,
    status: "PENDING",
    daysAgo: 22,
    city: "Lahore",
    items: [
      { productIndex: 7, quantity: 3 },
      { productIndex: 21, quantity: 1 },
    ],
  },
  {
    customerIndex: 1,
    status: "DELIVERED",
    daysAgo: 26,
    city: "Karachi",
    items: [
      { productIndex: 4, quantity: 1 },
      { productIndex: 22, quantity: 1 },
      { productIndex: 15, quantity: 2 },
    ],
  },
  {
    customerIndex: 2,
    status: "DELIVERED",
    daysAgo: 29,
    city: "Islamabad",
    items: [
      { productIndex: 16, quantity: 1 },
      { productIndex: 8, quantity: 2 },
    ],
  },
] satisfies DemoOrderPlan[];

async function main() {
  const adminEmail = process.env.SEED_ADMIN_EMAIL || "admin@sabzidash.pk";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "Admin@12345";
  const riderPassword = process.env.SEED_RIDER_PASSWORD || "Rider@12345";
  const customerPassword = "Customer@12345";
  const [
    adminPasswordHash,
    riderPasswordHash,
    ...customerPasswordHashes
  ] = await Promise.all([
    hash(adminPassword, 12),
    hash(riderPassword, 12),
    ...demoCustomers.map(() => hash(customerPassword, 12)),
  ]);

  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.rider.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.admin.deleteMany();

  await prisma.admin.create({
    data: {
      username: "admin",
      email: adminEmail,
      passwordHash: adminPasswordHash,
    },
    select: { id: true },
  });

  const riders = await Promise.all(
    demoRiders.map((rider) =>
      prisma.rider.create({
        data: { ...rider, passwordHash: riderPasswordHash },
        select: { id: true, name: true, email: true },
      }),
    ),
  );

  const customers = await Promise.all(
    demoCustomers.map((customer, index) =>
      prisma.customer.create({
        data: {
          ...customer,
          passwordHash: customerPasswordHashes[index],
        },
        select: { id: true, name: true, phone: true },
      }),
    ),
  );
  const products = await Promise.all(
    seedProducts.map((product) => prisma.product.create({ data: product })),
  );

  const usedOrderNumbers = new Set<string>();
  const nextOrderNumber = () => {
    let orderNumber = generateOrderNumber();
    while (usedOrderNumbers.has(orderNumber)) {
      orderNumber = generateOrderNumber();
    }
    usedOrderNumbers.add(orderNumber);
    return orderNumber;
  };

  let assignedOrderIndex = 0;
  for (const plan of demoOrders) {
    const customer = customers[plan.customerIndex];
    const createdAt = new Date(Date.now() - plan.daysAgo * 24 * 60 * 60 * 1000);
    const subtotal = plan.items.reduce(
      (total, item) =>
        total + products[item.productIndex].price * item.quantity,
      0,
    );
    const totals = calculateTotals(subtotal);
    const assignedRider =
      plan.status === "CONFIRMED" ||
      plan.status === "OUT_FOR_DELIVERY" ||
      plan.status === "DELIVERED"
        ? riders[assignedOrderIndex++ % riders.length]
        : undefined;

    await prisma.order.create({
      data: {
        orderNumber: nextOrderNumber(),
        status: plan.status,
        customer: { connect: { id: customer.id } },
        ...(assignedRider
          ? { rider: { connect: { id: assignedRider.id } } }
          : {}),
        fullName: customer.name,
        phone: customer.phone,
        address: `${100 + plan.customerIndex} ${customer.name.split(" ")[0]} Street`,
        city: plan.city,
        ...(plan.deliveryNotes ? { deliveryNotes: plan.deliveryNotes } : {}),
        paymentMethod: "cash-on-delivery",
        ...totals,
        placedAt: createdAt,
        createdAt,
        items: {
          create: plan.items.map((item) => {
            const product = products[item.productIndex];
            return {
              product: { connect: { id: product.id } },
              quantity: item.quantity,
              unitPrice: product.price,
            };
          }),
        },
      },
    });
  }

  const riderOrderCounts = await Promise.all(
    riders.map(async (rider) => {
      const totalOrders = await prisma.order.count({
        where: { riderId: rider.id },
      });
      await prisma.rider.update({
        where: { id: rider.id },
        data: { totalOrders },
      });
      return { rider, totalOrders };
    }),
  );

  await prisma.order.create({
    data: {
      orderNumber: nextOrderNumber(),
      status: "CART",
      customer: { connect: { id: customers[0].id } },
      items: {
        create: [
          {
            product: { connect: { id: products[0].id } },
            quantity: 1,
          },
          {
            product: { connect: { id: products[15].id } },
            quantity: 2,
          },
        ],
      },
    },
  });

  const [
    customerCount,
    adminCount,
    riderCount,
    productCount,
    orderCount,
    orderItemCount,
  ] = await Promise.all([
    prisma.customer.count(),
    prisma.admin.count(),
    prisma.rider.count(),
    prisma.product.count(),
    prisma.order.count(),
    prisma.orderItem.count(),
  ]);

  console.log("Seed complete:");
  console.log(`Customers: ${customerCount}`);
  console.log(`Admins: ${adminCount}`);
  console.log(`Riders: ${riderCount}`);
  for (const { rider, totalOrders } of riderOrderCounts) {
    console.log(`Rider ${rider.name} (${rider.email}): ${totalOrders} orders`);
  }
  console.log(`Rider demo password: ${riderPassword}`);
  console.log(`Products: ${productCount}`);
  console.log(`Orders: ${orderCount}`);
  console.log(`Order items: ${orderItemCount}`);
}

main()
  .catch(() => {
    console.error("Seed failed");
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
