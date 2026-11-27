import Image from "next/image";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import Marquee from "@/components/Marquee";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";

// Temporary preview of step 2. Replaced by the real home page later.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-6">
      <Marquee
        items={[
          "Fresh in 30 min",
          "Free delivery over Rs. 2,000",
          "Direct from the mandi",
          "Pay on delivery",
        ]}
      />

      <h1 className="font-display text-4xl font-black">Sabzi Dash</h1>

      <div className="flex flex-wrap items-center gap-3">
        <Button>Start shopping</Button>
        <Button variant="secondary">Add to cart</Button>
        <Button variant="ink" size="sm">
          Checkout
        </Button>
        <Button variant="light" href="/">
          Link button
        </Button>
        <Badge tone="pista">Organic</Badge>
        <Badge tone="mango" tilt={-4} mono>
          Rs. 320
        </Badge>
        <Badge tone="beet">Out of stock</Badge>
      </div>

      <section className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
        {products.map((p) => (
          <div key={p.id} className="sticker-card overflow-hidden">
            <Image
              src={p.image}
              alt={p.name}
              width={400}
              height={300}
              className="h-auto w-full"
            />
            <div className="p-3">
              <p className="text-sm font-bold">{p.name}</p>
              <p className="font-mono text-xs text-muted">
                {formatPrice(p.price)} / {p.unit}
              </p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
