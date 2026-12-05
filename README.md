# Sabzi Dash

## Group details

| | |
|---|---|
| Group number | |
| Topic | Online grocery shopping delivery store |
| Member A | Amani Jumalom, 24i-2137 |
| Member B | Aqsa Noor Amin, 24i-2010 |
| Repository | [AJ-966/sabzi-dash](https://github.com/AJ-966/sabzi-dash) |
| Video | |

## About

Sabzi Dash is a Pakistani online grocery storefront for fresh fruit, vegetables,
dairy, bakery, meat and pantry essentials. Customers can search and filter the
catalogue, manage a database-backed cart, check out with cash on delivery, and
track their orders. Administrators can manage products and review store
statistics. Riders are responsible for changing assigned order statuses.

The application uses server-rendered pages and server-side authorization. Prices
are stored in PKR, and delivery is available in Lahore, Karachi and Islamabad.

## Technology stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS v4
- Prisma 6.19
- MongoDB Atlas
- Auth.js v5 with the Credentials provider and JWT sessions
- Zod validation and bcryptjs password hashing

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the example environment file and add your MongoDB Atlas connection URL:

   ```powershell
   Copy-Item .env.example .env
   ```

   Set `DATABASE_URL` in `.env` to your own MongoDB Atlas URL. Do not commit
   `.env`. Keep `AUTH_TRUST_HOST=true` for a self-hosted app behind a trusted
   host or reverse proxy.

3. Generate an Auth.js secret and put the generated value in `AUTH_SECRET` in
   `.env`:

   ```bash
   npx auth secret
   ```

4. Apply the Prisma schema, create the demo data, and start the app:

   ```bash
   npm run db:push
   npm run db:seed
   npm run dev
   ```

   Visit [http://localhost:3000](http://localhost:3000). The seed script replaces
   existing app records with the demo dataset, so do not run it against a
   production database.

5. Optional checks:

   ```bash
   npm run lint
   npm run build
   npm run start
   ```

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@sabzidash.pk` | `Admin@12345` |
| Customer | `ayesha@example.com` | `Customer@12345` |
| Rider | `rider1@sabzidash.pk` | `Rider@12345` |

The seed also creates two additional customer demo accounts. Customer
registration always creates a Customer, never an Admin or Rider. Admin and
Rider accounts are created only by the seed script. Set `SEED_RIDER_PASSWORD`
to override the demo rider password.

## Data models

The Prisma schema defines six MongoDB models. All document IDs are MongoDB
ObjectIds represented as 24-character hexadecimal strings.

| Model | Purpose and relations |
|---|---|
| `Customer` | Customer profile, unique email, bcrypt `passwordHash`, role and creation date. One Customer has many Orders. |
| `Admin` | Admin username, unique email, bcrypt `passwordHash`, role and creation date. Admin accounts are seeded only. |
| `Rider` | Rider name, unique email, bcrypt `passwordHash`, role, assigned-order count and creation date. One Rider has many Orders. |
| `Product` | Grocery catalogue entry with category, PKR price, unit, image, rating and availability details. |
| `Order` | Cart or placed order, delivery details, totals, status and optional assigned Rider. Each Order belongs to one Customer and may belong to one Rider; it has many OrderItems. |
| `OrderItem` | Product and quantity in an Order, with the unit price captured at checkout. Each OrderItem belongs to one Order and one Product. |

Customer, Admin and Rider are separate models, and each model stores its own
role. Their emails must be unique across all three models. `Customer.orders`
and `Order.customer`, and `Rider.orders` and `Order.rider`, form one-to-many
relations. Orders and Products have a many-to-many relation through
`OrderItem`; the join model also stores quantity and the checkout unit price.

MongoDB does not support Prisma Migrate, so the schema in
`prisma/schema.prisma` is applied with `prisma db push` instead of committed
migrations.

## Pages and routes

| Access | Route | Description |
|---|---|---|
| Public | `/` | Storefront home page |
| Public | `/shop` | Searchable and filterable product catalogue |
| Public | `/shop/[id]` | Product detail |
| Public | `/categories/[slug]` | Products in a category |
| Public | `/about` | Store information |
| Public | `/login` | Customer, admin and rider sign-in |
| Public | `/register` | Customer registration |
| Public | `/403` | Friendly access-denied page |
| Storefront | `/`, `/shop`, `/shop/[id]`, `/categories/*`, `/about` | Logged-out visitors, customers and admins |
| Customer | `/cart` | Current customer's database-backed cart |
| Customer | `/checkout` | Delivery form and order placement |
| Customer | `/dashboard` | Customer's order history |
| Customer | `/dashboard/orders/[id]` | Own order details and cancellation |
| Admin | `/admin` | Revenue, order statistics and recent orders |
| Admin | `/admin/products` | Product search and management |
| Admin | `/admin/products/new` | Create a product |
| Admin | `/admin/products/[id]/edit` | Update a product |
| Admin | `/admin/orders` | Filter and review orders |
| Admin | `/admin/orders/[id]` | Read order details |
| Rider | `/rider` | Rider placeholder |

The proxy redirects signed-out visitors from protected pages to `/login` with a
`callbackUrl`. It also routes signed-in users away from login and registration,
redirects riders to `/rider`, and blocks cross-role access. Route Handlers and
Server Actions repeat authorization checks on the server; the proxy is not the
only check. Customers can use their cart and dashboard; only riders can access
`/rider` or change order status. Admins can review orders but cannot change
their status. Customers can still cancel their own PENDING orders.

## API endpoints

All API errors use `{ "error": "..." }`. Unhandled server errors return only
`{ "error": "Something went wrong" }`; API validation uses 400, unauthenticated
requests use 401, forbidden requests use 403, missing resources use 404, and
successful creation uses 201.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/products` | Public | Search, category/stock/organic filters, sort and pagination |
| `POST` | `/api/products` | Admin | Create a product |
| `GET` | `/api/products/[id]` | Public | Read one product |
| `PATCH` | `/api/products/[id]` | Admin | Update a product |
| `DELETE` | `/api/products/[id]` | Admin | Delete a product not used by an order |
| `GET` | `/api/cart` | Customer | Read the signed-in customer's cart |
| `POST` | `/api/cart/items` | Customer | Add a product to the cart |
| `PATCH` | `/api/cart/items/[productId]` | Customer | Change an item's quantity |
| `DELETE` | `/api/cart/items/[productId]` | Customer | Remove an item from the cart |
| `GET` | `/api/orders` | Customer or Admin | List own orders, or all placed orders for an admin; supports status and pagination |
| `POST` | `/api/orders` | Customer | Place the current cart as an order |
| `GET` | `/api/orders/[id]` | Owner or Admin | Read an order after ownership authorization |
| `PATCH` | `/api/orders/[id]` | Owning Customer or assigned Rider | Cancel an own PENDING order or change an assigned order's status |
| `GET`, `POST` | `/api/auth/[...nextauth]` | Auth.js | Auth.js route handlers |
| `GET` | `/api/admin/stats` | Admin | Read admin dashboard statistics |

## Implementation notes

- MongoDB access uses the shared Prisma client in `lib/prisma.ts`.
- Pages load database data in Server Components. Interactive forms use Client
  Components with `useActionState` or `useFormStatus` where needed.
- Server Actions handle registration, cart changes, checkout, order updates and
  product management. Credentials are checked with bcrypt-hashed passwords.
- Customer, Admin and Rider records are selected explicitly in Prisma queries;
  `passwordHash` is never returned in an API response.
- `loading.tsx`, route error boundaries, a root error boundary, a global error
  page and a friendly not-found page provide user-facing feedback without
  exposing stack traces or internal error messages.
- All routes receive `X-Content-Type-Options: nosniff`, `X-Frame-Options:
  DENY`, and `Referrer-Policy: strict-origin-when-cross-origin`.

## Project structure

```text
app/            Pages, Route Handlers, Server Actions and route boundaries
components/     Reusable typed UI components
lib/            Validation, authorization, Prisma client and data services
prisma/         MongoDB schema and demo seed
public/         Product illustrations and storefront assets
types/          Shared TypeScript types
```

## Group contributions

| Member | Git history | Contributions |
|---|---|---|
| A: Amani Jumalom (24i-2137) | Initial setup, shared storefront components, catalogue and shop features, README updates (authored as `AJ`) | Project setup, Night Market theme, mock data and types, product illustrations, home/about/shop/product/category pages, shared components and layout |
| B: Aqsa Noor Amin (24i-2010) | Team details, cart feature and checkout feature (authored as `Aqsa Noor` / `aqsa-y`) | Cart state and page, navbar count, checkout validation and confirmation, responsive polish and final README |
