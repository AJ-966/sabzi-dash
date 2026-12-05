import bcrypt from "bcryptjs";
import { Prisma } from "@prisma/client";
import { ApiError } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import type {
  createRiderSchema,
  resetRiderPasswordSchema,
} from "@/lib/validators";
import type { z } from "zod";

export const riderSelect = {
  id: true,
  name: true,
  email: true,
  totalOrders: true,
  createdAt: true,
} satisfies Prisma.RiderSelect;

type CreateRiderInput = z.infer<typeof createRiderSchema>;
type ResetRiderPasswordInput = z.infer<typeof resetRiderPasswordSchema>;

const duplicateEmailMessage = "An account with this email already exists.";

export async function listRiders() {
  return prisma.rider.findMany({
    orderBy: { createdAt: "desc" },
    select: riderSelect,
  });
}

export async function getRiderMe(id: string) {
  return prisma.rider.findUnique({
    where: { id },
    select: { name: true, totalOrders: true },
  });
}

export async function listTopRiders(limit: number) {
  return prisma.rider.findMany({
    orderBy: [{ totalOrders: "desc" }, { createdAt: "asc" }],
    take: limit,
    select: riderSelect,
  });
}

export async function createRider(data: CreateRiderInput) {
  const [existingAdmin, existingRider, existingCustomer] = await Promise.all([
    prisma.admin.findUnique({ where: { email: data.email }, select: { id: true } }),
    prisma.rider.findUnique({ where: { email: data.email }, select: { id: true } }),
    prisma.customer.findUnique({ where: { email: data.email }, select: { id: true } }),
  ]);
  if (existingAdmin || existingRider || existingCustomer) {
    throw new ApiError(duplicateEmailMessage, 409);
  }

  const passwordHash = await bcrypt.hash(data.password, 12);
  try {
    return await prisma.rider.create({
      data: {
        name: data.name,
        email: data.email,
        passwordHash,
        role: "RIDER",
        totalOrders: 0,
      },
      select: riderSelect,
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new ApiError(duplicateEmailMessage, 409);
    }
    throw error;
  }
}

export async function resetRiderPassword(
  id: string,
  data: ResetRiderPasswordInput,
) {
  const rider = await prisma.rider.findUnique({
    where: { id },
    select: { id: true },
  });
  if (!rider) throw new ApiError("Rider not found", 404);

  const passwordHash = await bcrypt.hash(data.password, 12);
  return prisma.rider.update({
    where: { id },
    data: { passwordHash },
    select: riderSelect,
  });
}
