import { ApiError } from "@/lib/api";
import { calculateTotals } from "@/lib/pricing";
import { prisma } from "@/lib/prisma";
import { generateOrderNumber } from "@/lib/order-number";

const cartSelect = {
  id: true,
  items: {
    select: {
      productId: true,
      quantity: true,
      product: {
        select: {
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
        },
      },
    },
  },
} as const;

export async function getCart(customerId: string) {
  const cart = await prisma.order.findFirst({
    where: { customerId, status: "CART" },
    select: cartSelect,
  });
  const items = cart?.items ?? [];
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  return { items, ...calculateTotals(subtotal) };
}

export async function getCartItemCount(customerId: string) {
  const cart = await prisma.order.findFirst({
    where: { customerId, status: "CART" },
    select: { items: { select: { quantity: true } } },
  });
  return cart?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0;
}

export async function addCartItem(
  customerId: string,
  productId: string,
  quantity: number,
) {
  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: { id: true, inStock: true },
  });
  if (!product) throw new ApiError("Product not found", 404);
  if (!product.inStock) throw new ApiError("Product is out of stock", 400);
  const addedQuantity = Math.min(20, Math.max(1, quantity));

  let cart = await prisma.order.findFirst({
    where: { customerId, status: "CART" },
    select: { id: true },
  });
  if (!cart) {
    cart = await prisma.order.create({
      data: { customerId, orderNumber: generateOrderNumber(), riderId: null },
      select: { id: true },
    });
  }

  const existing = await prisma.orderItem.findUnique({
    where: { orderId_productId: { orderId: cart.id, productId } },
    select: { quantity: true },
  });
  await prisma.orderItem.upsert({
    where: { orderId_productId: { orderId: cart.id, productId } },
    create: {
      orderId: cart.id,
      productId,
      quantity: addedQuantity,
    },
    update: {
      quantity: Math.min(20, Math.max(1, (existing?.quantity ?? 0) + addedQuantity)),
    },
  });

  return getCart(customerId);
}

export async function updateCartItem(
  customerId: string,
  productId: string,
  quantity: number,
) {
  const cart = await prisma.order.findFirst({
    where: { customerId, status: "CART" },
    select: { id: true },
  });
  if (!cart) throw new ApiError("Cart item not found", 404);

  const result = await prisma.orderItem.updateMany({
    where: { orderId: cart.id, productId },
    data: { quantity },
  });
  if (result.count === 0) throw new ApiError("Cart item not found", 404);
}

export async function removeCartItem(customerId: string, productId: string) {
  const cart = await prisma.order.findFirst({
    where: { customerId, status: "CART" },
    select: { id: true },
  });
  if (!cart) throw new ApiError("Cart item not found", 404);

  await prisma.orderItem.deleteMany({
    where: { orderId: cart.id, productId },
  });
}
