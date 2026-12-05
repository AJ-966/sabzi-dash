import type { Metadata } from "next";
import Image from "next/image";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import CategoryChip from "@/components/CategoryChip";
import Marquee from "@/components/Marquee";
import ProductCard from "@/components/ProductCard";
import { categories } from "@/lib/categories";
import { listCatalogProducts } from "@/lib/services/products";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: { absolute: "Sabzi Dash | Fresh groceries delivered in 30 minutes" },
  description:
    "Order fresh fruit, sabzi, dairy and pantry staples online. Sabzi Dash delivers from the mandi to your door in 30 minutes.",
};

const steps = [
  {
    title: "Pick your sabzi",
    text: "Browse fresh produce and pantry staples, then add what you need to your basket.",
  },
  {
    title: "Check out in a minute",
    text: "Enter your address, choose pay on delivery and confirm your order.",
  },
  {
    title: "We bring it fresh",
    text: "Your order is packed cold and arrives at your door in about 30 minutes.",
  },
];

// Server Component: it only displays data, so it needs no client-side state.
export default async function Home() {
  const products = await listCatalogProducts();
  const featured = [...products]
    .filter((p) => p.inStock)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-8 pt-6">
      <Marquee
        items={[
          "Fresh in 30 min",
          "Free delivery over Rs. 2,000",
          "Direct from the mandi",
          "Pay on delivery",
        ]}
      />

      {/* Hero */}
      <section className="flex flex-col items-center gap-10 lg:flex-row">
        <div className="flex flex-1 flex-col items-start gap-5">
          <Badge tone="pista" mono className="py-1.5">
            LAHORE · KARACHI · ISLAMABAD
          </Badge>
          <h1 className="font-display text-4xl font-black leading-[1.1] sm:text-5xl">
            Fresh from the mandi,{" "}
            <span className="inline-block -rotate-1 rounded-xl bg-mango px-2">
              at your door
            </span>{" "}
            in 30 minutes.
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-muted">
            Fruit, sabzi, dairy and daily pantry staples. Pick what you need, we
            pack it cold and bring it home.
          </p>
          <p className="max-w-lg rounded-xl border-2 border-dashed border-ink bg-milk px-4 py-3 font-mono text-xs leading-relaxed text-muted">
            <dfn className="font-bold not-italic text-ink">mandi</dfn> (n.) the
            wholesale market where the day&apos;s freshest produce arrives
            straight from the farm.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/shop">Start shopping</Button>
            <Button href="/about" variant="light">
              How it works
            </Button>
          </div>
        </div>

        <div className="relative w-full max-w-sm shrink-0 lg:max-w-md">
          <Image
            src="/hero-basket.svg"
            alt="A basket of apples, oranges and leafy greens"
            width={400}
            height={400}
            priority
            className="h-auto w-full"
          />
          <Badge
            tone="light"
            mono
            tilt={6}
            className="absolute bottom-8 right-0 px-4 py-2 text-sm shadow-sticker-sm"
          >
            Rs. 320 / kg
          </Badge>
          <Badge
            tone="pista"
            tilt={-8}
            className="absolute left-0 top-8 px-4 py-1.5 text-sm"
          >
            Just picked
          </Badge>
        </div>
      </section>

      {/* Categories */}
      <section aria-labelledby="aisles" className="flex flex-col gap-5">
        <h2 id="aisles" className="font-display text-2xl font-bold">
          Shop by aisle
        </h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((c) => (
            <CategoryChip key={c.slug} category={c} />
          ))}
        </div>
      </section>

      {/* Featured */}
      <section aria-labelledby="featured" className="flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="featured" className="font-display text-2xl font-bold">
            Today&apos;s top picks
          </h2>
          <Button href="/shop" variant="secondary" size="sm">
            View all products
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              showCategory
              priority={i < 2}
              tilt={i % 2 ? 5 : -4}
            />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section
        aria-labelledby="how"
        className="sticker-card flex flex-col gap-6 bg-pista-tint p-6 sm:p-8"
      >
        <h2 id="how" className="font-display text-2xl font-bold">
          Groceries in three steps
        </h2>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-beet font-display font-black text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="font-bold">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Testimonials */}
      <section aria-labelledby="love" className="flex flex-col gap-5">
        <h2 id="love" className="font-display text-2xl font-bold">
          Loved by busy kitchens
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.id} className="sticker-card flex flex-col gap-4 p-5">
              <blockquote className="leading-relaxed">{t.quote}</blockquote>
              <figcaption className="mt-auto font-mono text-xs text-muted">
                <span className="font-bold text-ink">{t.name}</span> · {t.city}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Closing call to action */}
      <section className="flex flex-col items-start justify-between gap-5 rounded-3xl border-2 border-ink bg-beet p-8 text-white shadow-sticker sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold">
            Free delivery on orders over Rs. 2,000
          </h2>
          <p className="mt-1">Stock up on the week&apos;s sabzi in one go.</p>
        </div>
        <Button href="/shop" variant="secondary">
          Shop now
        </Button>
      </section>
    </main>
  );
}
