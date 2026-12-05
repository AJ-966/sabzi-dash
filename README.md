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

## About the app

Sabzi Dash is a grocery delivery storefront for Pakistani cities, with prices in PKR. Shoppers browse fresh produce, dairy, bakery, meat and pantry items by aisle, search, filter and sort the catalogue, and view details for each product. The catalogue, customer carts and orders are stored in MongoDB through Prisma.

The name comes from *sabzi* (vegetables) and *mandi* (the wholesale market where the day's freshest produce arrives).

The cart supports quantity controls and checkout validation. Cart contents are held in client-side memory and reset when the page is refreshed.

## How to run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # ESLint
```

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4. Fonts (Unbounded, Schibsted Grotesk, Martian Mono) are self-hosted through `@fontsource`, so no network access is needed at build time.

Set `DATABASE_URL` and `AUTH_SECRET` in `.env` before using authentication. Customer registration and login use Auth.js v5 Credentials with JWT sessions; admin accounts are created by the seed script.

## Routes

| Route | What it shows | Type |
|---|---|---|
| `/` | Hero, marquee, aisles, top picks, how it works, testimonials | Server |
| `/shop` | All 24 products with search, category filter, stock filter and sort | Server page + Client `ShopBrowser` |
| `/shop/[id]` | Product detail, quantity picker, related products. Unknown id gives 404 | Dynamic, Server |
| `/categories/[slug]` | Products in one aisle. Unknown slug gives 404 | Dynamic, Server |
| `/about` | Story, values, delivery zones, FAQ | Server |
| `/cart` | Cart items, quantity controls, delivery and total summary | Server page + Server Components and Server Actions |
| `/checkout` | Delivery form, order summary and order confirmation | Server page + Client `CheckoutForm` and Server Action |
| `/dashboard` | Customer order list and summary | Server page |
| `/dashboard/orders/[id]` | Customer order details and cancellation | Server page + Server Action |
| `/admin` | Revenue, order statistics and recent orders | Server page |
| `/admin/products` | Searchable, paginated product management | Server page + Server Actions |
| `/admin/products/new` | Create a product | Server page + Client form + Server Action |
| `/admin/products/[id]/edit` | Edit a product | Server page + Client form + Server Action |
| `/admin/orders` | Filterable, paginated order management | Server page |
| `/admin/orders/[id]` | Order, customer and delivery details; update status | Server page + Server Action |
| `/register` | Customer registration | Server page + Server Action |
| `/login` | Customer and admin login | Server page + Server Action |
| not-found | Custom 404 page | Server |

`loading.tsx` and `error.tsx` provide route-level feedback for the shop, cart, dashboard and admin sections.

## Project structure

```
app/            Routes, layouts, loading and not-found pages
components/     Reusable typed components
data/           Testimonials
lib/            Helpers, Prisma client and database services
public/         Product illustrations (SVG) and hero image
types/          Shared TypeScript types
```

## Server and Client Components

- Pages that only display data (home, about, product detail, category) are Server Components.
- `Navbar` reads the Auth.js session and database cart count on the server; `NavbarClient` handles the mobile menu and active link.
- `ShopBrowser` is a Client Component: search text, category, stock filter and sort order are state that changes on every interaction.
- `QuantityStepper` and `AddToCart` are Client Components for quantity controls and cart Server Actions.
- Cart data is read from the customer's `CART` order; cart changes and checkout use Server Actions.
- `CartView`, `CartItemRow` and `CartSummary` are Server Components with database-backed props.
- `CheckoutForm` submits to a Server Action and displays server-side field validation; successful orders appear in the customer dashboard.
- Every admin page and admin Server Action performs its own authorization check; product and order mutations use the shared services.

## Contribution table

| Member | Git history | Contributions |
|---|---|---|
| A: Amani Jumalom (24i-2137) | Initial setup, shared storefront components, catalogue and shop features, README updates (authored as `AJ`) | Project setup, Night Market theme, mock data and types, product illustrations, home/about/shop/product/category pages, shared components and layout |
| B: Aqsa Noor Amin (24i-2010) | Team details, cart feature and checkout feature (authored as `Aqsa Noor` / `aqsa-y`) | Cart state and page, navbar count, checkout validation and confirmation, responsive polish and final README |

## AI tools used
