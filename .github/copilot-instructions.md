# Sabzi Dash: rules for every task

Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Prisma 6.19 with MongoDB, Auth.js (next-auth v5) Credentials provider with JWT sessions, Zod, bcryptjs.

## Hard rules
- Prisma 6.19 only. Never run prisma migrate (unsupported on MongoDB); use prisma db push. No Decimal type: prices are Int in PKR.
- Use the single client: import { prisma } from "@/lib/prisma".
- Next.js 16: the middleware file is proxy.ts and it exports a function named proxy. params and searchParams are Promises. When unsure, read the official docs instead of assuming Next 13-15 behaviour.
- Authorisation is checked on the server in EVERY Route Handler and Server Action through helpers in lib/authz.ts. Never trust the client for prices, role or user id. Hiding a button is not security.
- Never return passwordHash. Always use Prisma select to choose returned fields.
- Validate all input with Zod schemas in lib/validators.ts, on the server.
- API errors are JSON { "error": "message" } with status 200/201/400/401/403/404/409/500. No stack traces to users.
- Keep the existing UI and Tailwind styling. Reuse existing components. Only change data sources and behaviour.
- Client Components only where interactivity is needed. Format money with formatPrice from lib/format.ts.

## Data model (6 models, ids are MongoDB ObjectId strings)
- Customer: id, name, email (unique), passwordHash, phone?, role (enum Role, default CUSTOMER), createdAt. Has many Orders.
- Admin: id, username, email (unique), passwordHash, role (default ADMIN), createdAt. Created by the seed script only, never by registration.
- Rider: id, name, email (unique), passwordHash, role (default RIDER), totalOrders Int (default 0), createdAt. Has many Orders.
- Product: id, name, category (enum Category: FRUITS, VEGETABLES, DAIRY_EGGS, BAKERY, MEAT_FISH, PANTRY), price Int, unit (enum Unit: KG, DOZEN, LITRE, BUNCH, PACK, PIECE), image, rating Float, inStock Boolean, organic Boolean, description, createdAt.
- Order: id, orderNumber (unique, set at creation, format SD-<base36 time>-<4 digits>), status (enum OrderStatus: CART, PENDING, CONFIRMED, OUT_FOR_DELIVERY, DELIVERED, CANCELLED), customerId, riderId? (empty until a rider takes the order) pointing to Rider, fullName?, phone?, address?, city?, deliveryNotes?, paymentMethod (default cash-on-delivery), subtotal Int?, deliveryFee Int?, total Int?, placedAt DateTime?, createdAt. A customer's cart is their single Order with status CART.
- OrderItem: id, orderId, productId, quantity Int (1 to 20), unitPrice Int? (copied from Product.price when the order is placed). Unique on (orderId, productId). This is the many-to-many link between Order and Product.
- Role enum: CUSTOMER, ADMIN, RIDER.

## Business rules
- Delivery fee Rs. 150, free when subtotal is above 2000. Cities: Lahore, Karachi, Islamabad. Phone regex ^03\d{2}-?\d{7}$. Payment: cash on delivery only.
- Cart totals are computed live from current prices. When an order is placed, subtotal, deliveryFee, total and each unitPrice are saved.
- Net revenue = sum of Order.total where status is CONFIRMED, OUT_FOR_DELIVERY or DELIVERED.

## Access
- The storefront (/, /shop, /shop/[id], /categories/*, /about) is for logged-out visitors, customers and admins; riders are redirected to /rider.
- Customers: add to cart, /cart, /checkout, /dashboard.
- Admins: /admin/*, and admins do NOT change order status.
- Riders: only /rider. Only riders change order status. Customers may still cancel their own PENDING order.
- Customer, Admin and Rider are separate tables. Login looks up Admin, then Rider, then Customer. An email must be unique across all three tables.
- The session carries id, role and name.
