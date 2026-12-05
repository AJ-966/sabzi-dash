import { z } from "zod";

export const objectIdSchema = z
  .string()
  .regex(/^[a-fA-F0-9]{24}$/, "Invalid id");

const categorySchema = z.enum([
  "FRUITS",
  "VEGETABLES",
  "DAIRY_EGGS",
  "BAKERY",
  "MEAT_FISH",
  "PANTRY",
]);

const unitSchema = z.enum(["KG", "DOZEN", "LITRE", "BUNCH", "PACK", "PIECE"]);

export const productQuerySchema = z.object({
  q: z.string().trim().optional(),
  category: categorySchema.optional(),
  inStock: z.enum(["true"]).optional(),
  organic: z.enum(["true"]).optional(),
  sort: z.enum(["price-asc", "price-desc", "rating", "name"]).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

export const createProductSchema = z.object({
  name: z.string().trim().min(1).max(120),
  category: categorySchema,
  price: z.number().int().nonnegative(),
  unit: unitSchema,
  image: z.string().trim().min(1),
  rating: z.number().min(0).max(5),
  inStock: z.boolean(),
  organic: z.boolean(),
  description: z.string().trim().min(1),
});

export const updateProductSchema = createProductSchema
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one product field is required",
  });

export const addCartItemSchema = z.object({
  productId: objectIdSchema,
  quantity: z.number().int(),
});

export const updateCartItemSchema = z.object({
  quantity: z.number().int().min(1).max(20),
});

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(3),
  phone: z.string().regex(/^03\d{2}-?\d{7}$/, "Enter a valid Pakistani mobile number"),
  address: z.string().trim().min(10),
  city: z.enum(["Lahore", "Karachi", "Islamabad"]),
  deliveryNotes: z.string().trim().optional(),
  paymentMethod: z.literal("cash-on-delivery"),
});

export const orderListQuerySchema = z.object({
  status: z.enum([
    "CART",
    "PENDING",
    "CONFIRMED",
    "OUT_FOR_DELIVERY",
    "DELIVERED",
    "CANCELLED",
  ]).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum([
    "CART",
    "PENDING",
    "CONFIRMED",
    "OUT_FOR_DELIVERY",
    "DELIVERED",
    "CANCELLED",
  ]),
});

const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required")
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
      .regex(/[A-Za-z]/, "Password must include at least one letter")
      .regex(/\d/, "Password must include at least one number"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required"),
});
