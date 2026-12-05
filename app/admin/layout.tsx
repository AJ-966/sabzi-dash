import Link from "next/link";
import { adminLogoutAction } from "@/app/actions/admin";
import SubmitButton from "@/components/SubmitButton";
import { requireAdmin } from "@/lib/authz";

const adminLinks = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/riders", label: "Riders" },
];

export default async function AdminLayout({
  children,
}: LayoutProps<"/admin">) {
  await requireAdmin();

  return (
    <>
      <header className="border-b-2 border-ink bg-mist">
        <nav
          aria-label="Admin"
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4"
        >
          <Link href="/admin" className="font-display text-xl font-black">
            Admin
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            {adminLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border-2 border-ink bg-milk px-4 py-2 text-sm font-bold hover:bg-pista"
              >
                {item.label}
              </Link>
            ))}
            <form action={adminLogoutAction}>
              <SubmitButton
                pendingText="Signing out…"
                variant="light"
                className="min-h-10 px-4 py-2 text-sm"
              >
                Logout
              </SubmitButton>
            </form>
          </div>
        </nav>
      </header>
      {children}
    </>
  );
}
