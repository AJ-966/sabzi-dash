import type { Metadata } from "next";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how Sabzi Dash sources fresh produce from the mandi, where we deliver and answers to common questions.",
};

const values = [
  {
    title: "Straight from the mandi",
    text: "We buy every morning from wholesale markets, so what reaches you was on the stall hours ago, not days.",
  },
  {
    title: "Cold, careful packing",
    text: "Dairy, meat and fish travel chilled. Delicate fruit gets its own padded crate.",
  },
  {
    title: "Fair, clear prices",
    text: "Prices are listed per kg, dozen or pack. What you see in the basket is what you pay.",
  },
];

const zones = [
  { city: "Lahore", areas: "Gulberg, DHA, Johar Town, Model Town, Cantt" },
  { city: "Karachi", areas: "Clifton, DHA, Gulshan, North Nazimabad, PECHS" },
  { city: "Islamabad", areas: "F-6 to F-11, G-9 to G-13, E-11, I-8, Bahria" },
];

const faqs = [
  {
    q: "How fast is delivery?",
    a: "Most orders arrive within 30 to 45 minutes. During peak hours or heavy rain it can take a little longer, and we will tell you at checkout.",
  },
  {
    q: "Is there a minimum order?",
    a: "No minimum. Delivery is free on orders over Rs. 2,000; below that a flat Rs. 150 fee applies.",
  },
  {
    q: "How do I pay?",
    a: "Pay on delivery in cash to the rider. Online payment is coming soon.",
  },
  {
    q: "What if something is not fresh?",
    a: "Tell the rider at the door or contact us the same day and we will replace the item or refund it.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-10">
      <header className="flex max-w-3xl flex-col gap-4">
        <h1 className="font-display text-4xl font-black sm:text-5xl">
          Groceries the way the{" "}
          <span className="inline-block -rotate-1 rounded-xl bg-pista px-2">
            mandi
          </span>{" "}
          intended.
        </h1>
        <p className="text-lg leading-relaxed text-muted">
          Sabzi Dash started with a simple idea: the freshest produce in the
          city is at the wholesale market early in the morning, so why should
          it take a day to reach your kitchen? We pick, pack and deliver it the
          same morning.
        </p>
      </header>

      <section aria-labelledby="values" className="flex flex-col gap-5">
        <h2 id="values" className="font-display text-2xl font-bold">
          What we care about
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="sticker-card flex flex-col gap-2 p-5">
              <h3 className="text-lg font-bold">{v.title}</h3>
              <p className="leading-relaxed text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="zones" className="flex flex-col gap-5">
        <h2 id="zones" className="font-display text-2xl font-bold">
          Where we deliver
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {zones.map((z) => (
            <div
              key={z.city}
              className="sticker-card flex flex-col gap-1 bg-mango-tint p-5"
            >
              <h3 className="font-display text-lg font-bold">{z.city}</h3>
              <p className="font-mono text-xs leading-relaxed text-muted">
                {z.areas}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="faq" className="flex flex-col gap-5">
        <h2 id="faq" className="font-display text-2xl font-bold">
          Frequently asked questions
        </h2>
        <div className="flex max-w-3xl flex-col gap-3">
          {faqs.map((f) => (
            <details key={f.q} className="sticker-card group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                {f.q}
                <span
                  aria-hidden
                  className="font-mono text-xl text-beet transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div>
        <Button href="/shop">Start shopping</Button>
      </div>
    </main>
  );
}
