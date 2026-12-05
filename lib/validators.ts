import { z } from "zod";

export const objectIdSchema = z
  .string()
  .regex(/^[a-fA-F0-9]{24}$/, "Invalid id");

export const categorySchema = z.enum([
  "FRUITS",
  "VEGETABLES",
  "DAIRY_EGGS",
  "BAKERY",
  "MEAT_FISH",
  "PANTRY",
]);

export const categorySlugSchema = z.enum([
  "fruits",
  "vegetables",
  "dairy-eggs",
  "bakery",
  "meat-fish",
  "pantry",
]);

const unitSchema = z.enum(["KG", "DOZEN", "LITRE", "BUNCH", "PACK", "PIECE"]);

const orderStatusSchema = z.enum([
  "CART",
  "PENDING",
  "CONFIRMED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
]);

function boundedInteger(defaultValue: number, min: number, max: number) {
  return z
    .preprocess(
      (value) => {
        if (value === undefined || value === "") return defaultValue;
        return typeof value === "string" ? Number(value) : value;
      },
      z.number().int().catch(defaultValue),
    )
    .transform((value) => Math.min(max, Math.max(min, value)));
}

export const productQuerySchema = z.object({
  q: z.string().trim().max(120).optional(),
  category: categorySchema.optional(),
  inStock: z.enum(["true"]).optional(),
  organic: z.enum(["true"]).optional(),
  sort: z.enum(["price-asc", "price-desc", "rating", "name"]).optional(),
  page: boundedInteger(1, 1, 10_000),
  limit: boundedInteger(12, 1, 50),
});

export const createProductSchema = z.object({
  name: z.string().trim().min(1).max(120),
  category: categorySchema,
  price: z.number().int().min(0).max(10_000_000),
  unit: unitSchema,
  image: z.string().trim().min(1).max(500),
  rating: z.number().min(0).max(5),
  inStock: z.boolean(),
  organic: z.boolean(),
  description: z.string().trim().min(1).max(2000),
});

export const updateProductSchema = createProductSchema
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one product field is required",
  });

export const addCartItemSchema = z.object({
  productId: objectIdSchema,
  quantity: z.number().int().min(1).max(20),
});

export const updateCartItemSchema = z.object({
  quantity: z.number().int().min(1).max(20),
});

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(3).max(100),
  phone: z.string().regex(/^03\d{2}-?\d{7}$/, "Enter a valid Pakistani mobile number"),
  address: z.string().trim().min(10).max(500),
  city: z.enum(["Lahore", "Karachi", "Islamabad"]),
  deliveryNotes: z.string().trim().max(500).optional(),
  paymentMethod: z.literal("cash-on-delivery"),
});

export const orderListQuerySchema = z.object({
  status: orderStatusSchema.optional(),
  page: boundedInteger(1, 1, 10_000),
  limit: boundedInteger(12, 1, 50),
});

export const updateOrderStatusSchema = z.object({
  status: orderStatusSchema,
});

export const riderAdvanceOrderSchema = z.object({
  orderId: objectIdSchema,
  nextStatus: z.enum(["OUT_FOR_DELIVERY", "DELIVERED"]),
});

const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required")
  .max(254, "Email must be 254 characters or fewer")
  .email("Please enter a valid email address")
  .transform((email) => email.toLowerCase());

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Name must be at least 3 characters")
      .max(60, "Name must be 60 characters or fewer"),
    email: emailSchema,
    phone: z.preprocess(
      (value) => (typeof value === "string" && !value.trim() ? undefined : value),
      z
        .string()
        .trim()
        .regex(/^03\d{2}-?\d{7}$/, "Enter a valid Pakistani mobile number")
        .optional(),
    ),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(128, "Password must be 128 characters or fewer")
      .regex(/[A-Za-z]/, "Password must include at least one letter")
      .regex(/\d/, "Password must include at least one number"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

const riderPasswordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(128, "Password must be 128 characters or fewer")
  .regex(/[A-Za-z]/, "Password must include at least one letter")
  .regex(/\d/, "Password must include at least one number");

export const createRiderSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Name must be at least 3 characters")
    .max(60, "Name must be 60 characters or fewer"),
  email: emailSchema,
  password: riderPasswordSchema,
});

export const createRiderFormSchema = createRiderSchema
  .extend({ confirmPassword: z.string().min(1, "Please confirm your password") })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export const resetRiderPasswordSchema = z.object({
  password: riderPasswordSchema,
});

export const resetRiderPasswordFormSchema = resetRiderPasswordSchema
  .extend({ confirmPassword: z.string().min(1, "Please confirm your password") })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required").max(128),
});

export const placedQuerySchema = z.object({
  placed: z.literal("1").optional(),
});
