import { Prisma } from "@prisma/client";
import type { Category } from "@prisma/client";
import { ApiError } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import type {
  createProductSchema,
  productQuerySchema,
  updateProductSchema,
} from "@/lib/validators";
import type { z } from "zod";

export const catalogProductSelect = {
  id: true,
  name: true,
  category: true,
  price: true,
  unit: true,
  image: true,
  rating: true,
  inStock: true,
  organic: true,
  description: true,
} satisfies Prisma.ProductSelect;

export const adminProductSelect = {
  ...catalogProductSelect,
  createdAt: true,
} satisfies Prisma.ProductSelect;

export async function listCatalogProducts() {
  return prisma.product.findMany({
    select: catalogProductSelect,
    orderBy: { createdAt: "desc" },
  });
}

export async function getCatalogProduct(id: string) {
  return prisma.product.findUnique({
    where: { id },
    select: catalogProductSelect,
  });
}

export async function getCatalogProductsByCategory(category: Category) {
  return prisma.product.findMany({
    where: { category },
    select: catalogProductSelect,
    orderBy: { createdAt: "desc" },
  });
}

export async function getRelatedCatalogProducts(
  category: Category,
  productId: string,
  limit = 4,
) {
  return prisma.product.findMany({
    where: { category, id: { not: productId } },
    select: catalogProductSelect,
    orderBy: { rating: "desc" },
    take: limit,
  });
}

type ProductFilters = z.infer<typeof productQuerySchema>;
type CreateProductInput = z.infer<typeof createProductSchema>;
type UpdateProductInput = z.infer<typeof updateProductSchema>;

export async function listProducts(filters: ProductFilters) {
  const where: Prisma.ProductWhereInput = {
    ...(filters.category ? { category: filters.category } : {}),
    ...(filters.inStock ? { inStock: true } : {}),
    ...(filters.organic ? { organic: true } : {}),
    ...(filters.q
      ? {
          OR: [
            { name: { contains: filters.q, mode: "insensitive" } },
            { description: { contains: filters.q, mode: "insensitive" } },
          ],
        }
      : {}),
  };
  const orderBy: Prisma.ProductOrderByWithRelationInput =
    filters.sort === "price-asc"
      ? { price: "asc" }
      : filters.sort === "price-desc"
        ? { price: "desc" }
        : filters.sort === "rating"
          ? { rating: "desc" }
          : filters.sort === "name"
            ? { name: "asc" }
            : { createdAt: "desc" };
  const skip = (filters.page - 1) * filters.limit;

  const [data, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      skip,
      take: filters.limit,
      select: adminProductSelect,
    }),
    prisma.product.count({ where }),
  ]);

  return {
    data,
    page: filters.page,
    limit: filters.limit,
    total,
    totalPages: Math.ceil(total / filters.limit),
  };
}

export async function createProduct(data: CreateProductInput) {
  return prisma.product.create({ data, select: adminProductSelect });
}

export async function getProduct(id: string) {
  return prisma.product.findUnique({
    where: { id },
    select: adminProductSelect,
  });
}

export async function updateProduct(id: string, data: UpdateProductInput) {
  if (!(await prisma.product.findUnique({ where: { id }, select: { id: true } }))) {
    throw new ApiError("Product not found", 404);
  }
  return prisma.product.update({
    where: { id },
    data,
    select: adminProductSelect,
  });
}

export async function deleteProduct(id: string) {
  const product = await prisma.product.findUnique({
    where: { id },
    select: { id: true },
  });
  if (!product) throw new ApiError("Product not found", 404);

  const orderItem = await prisma.orderItem.findFirst({
    where: { productId: id },
    select: { id: true },
  });
  if (orderItem) {
    throw new ApiError(
      "Part of existing orders. Mark it out of stock instead.",
      409,
    );
  }

  return prisma.product.delete({
    where: { id },
    select: adminProductSelect,
  });
}
