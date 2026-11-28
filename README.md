# Sabzi Dash

## Group details

| | |
|---|---|
| Group number | `<G__>` |
| Topic | #4 Grocery delivery |
| Member A | `Aqsa Noor Amin`, `24I-2010` |
| Member B | `Amani Jumaloom`, `24I-2137` |
| Repository | `<GitHub/GitLab link>` |
| Video | `<Google Drive / YouTube link>` |
| Vercel (bonus) | `<live link, if deployed>` |

## About the app

Sabzi Dash is a grocery delivery storefront for Pakistani cities, with prices in PKR. Shoppers browse fresh produce, dairy, bakery, meat and pantry items by aisle, search, filter and sort the catalogue, and view details for each product. All data is mock data kept in the project, with no backend or database.

The name comes from *sabzi* (vegetables) and *mandi* (the wholesale market where the day's freshest produce arrives).

## How to run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # ESLint
```

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4. Fonts (Unbounded, Schibsted Grotesk, Martian Mono) are self-hosted through `@fontsource`, so no network access is needed at build time.

## Routes

| Route | What it shows | Type |
|---|---|---|
| `/` | Hero, marquee, aisles, top picks, how it works, testimonials | Server |
| `/shop` | All 24 products with search, category filter, stock filter and sort | Server page + Client `ShopBrowser` |
| `/shop/[id]` | Product detail, quantity picker, related products. Unknown id gives 404 | Dynamic, Server |
| `/categories/[slug]` | Products in one aisle. Unknown slug gives 404 | Dynamic, Server |
| `/about` | Story, values, delivery zones, FAQ | Server |
| `/cart` | `<Member B to add>` | |
| `/checkout` | `<Member B to add>` | |
| not-found | Custom 404 page | Server |

`loading.tsx` exists for `/shop` and `/shop/[id]`. Every page exports `metadata` (title and description).

## Project structure

```
app/            Routes, layouts, loading and not-found pages
components/     Reusable typed components
data/           Mock data (products, categories, testimonials)
lib/            Small helpers (cn, formatPrice)
public/         Product illustrations (SVG) and hero image
types/          Shared TypeScript types
```

## Server and Client Components

- Pages that only display data (home, about, product detail, category) are Server Components.
- `Navbar` is a Client Component: it needs `useState` for the mobile menu and `usePathname` for the active link.
- `ShopBrowser` is a Client Component: search text, category, stock filter and sort order are state that changes on every interaction.
- `QuantityStepper` and `AddToCart` are Client Components: they hold the chosen quantity and handle button clicks.
- `<Member B to add: CartProvider, CheckoutForm and why each is a Client Component>`

## Contribution table

| Member | Pages | Components | Other |
|---|---|---|---|
| A: `<Name>` | Home, About, Shop, Product detail, Category pages, 404 | Navbar, Footer, Button, Badge, Marquee, CategoryChip, ProductCard, SearchBar, SortSelect, QuantityStepper, ShopBrowser, AddToCart | Project setup, Night Market theme and fonts, mock data and types, product illustrations, root layout, `loading.tsx` files |
| B: `<Name>` | `<Cart, Checkout>` | `<CartProvider, CartItemRow, CartSummary, FormField, CheckoutForm, Modal>` | `<Cart state, form validation, final README polish>` |

## AI tools used

- Claude (Anthropic): used for project planning, theme design, and generating code and product illustrations, which the members reviewed and can explain. `<Member B: add any tools you used>`
