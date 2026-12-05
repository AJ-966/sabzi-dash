import Link from "next/link";
import { categories } from "@/lib/categories";
import { getSession } from "@/lib/authz";

const companyLinks = [
  { href: "/about", label: "About us" },
  { href: "/shop", label: "All products" },
  { href: "/cart", label: "Your cart" },
];

export default async function Footer() {
  const session = await getSession();
  if (session?.user.role === "RIDER") return null;

  return (
    <footer className="mt-16 border-t-2 border-ink bg-ink text-mist">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <span className="font-display text-2xl font-black text-mango">
            Sabzi Dash
          </span>
          <p className="text-sm leading-relaxed text-mist/80">
            Fresh fruit, vegetables, dairy and pantry staples, delivered from
            the mandi to your door in 30 minutes.
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-display text-sm font-bold text-pista">
            Shop by aisle
          </h2>
          <ul className="flex flex-col gap-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/categories/${c.slug}`}
                  className="hover:text-mango"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 font-display text-sm font-bold text-pista">
            Company
          </h2>
          <ul className="flex flex-col gap-2 text-sm">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-mango">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 font-display text-sm font-bold text-pista">
            Delivery hours
          </h2>
          <p className="font-mono text-sm leading-relaxed text-mist/80">
            Daily, 8:00 AM to 11:00 PM
            <br />
            Lahore · Karachi · Islamabad
          </p>
        </div>
      </div>

      <div className="border-t border-mist/20 px-6 py-4 text-center font-mono text-xs text-mist/70">
        © {new Date().getFullYear()} Sabzi Dash. All rights reserved.
      </div>
    </footer>
  );
}
