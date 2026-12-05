"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/cn";
import SubmitButton from "@/components/SubmitButton";
import { logout } from "@/app/actions/auth";

interface NavLink {
  href: string;
  label: string;
}

interface NavbarClientProps {
  sessionUser: { name: string; role: "CUSTOMER" | "ADMIN" | "RIDER" } | null;
  totalItems: number;
}

const links: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
];

export default function NavbarClient({ sessionUser, totalItems }: NavbarClientProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const accountHref = sessionUser?.role === "ADMIN" ? "/admin" : "/dashboard";
  const accountLabel = sessionUser?.role === "ADMIN" ? "Admin" : "Dashboard";

  if (sessionUser?.role === "RIDER") {
    return (
      <header className="sticky top-0 z-40 border-b-2 border-ink bg-mist">
        <nav
          aria-label="Rider"
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3"
        >
          <Link
            href="/rider"
            className="-rotate-2 rounded-xl border-2 border-ink bg-beet px-4 py-2 font-display text-lg font-black text-white shadow-sticker-sm"
          >
            Sabzi Dash
          </Link>
          <div className="flex items-center gap-3">
            <span className="max-w-32 truncate font-bold" title={sessionUser.name}>
              {sessionUser.name}
            </span>
            <form action={logout}>
              <SubmitButton
                pendingText="Signing out…"
                className="min-h-11 px-4 py-2 text-sm"
              >
                Logout
              </SubmitButton>
            </form>
          </div>
        </nav>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-mist">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3"
      >
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="-rotate-2 rounded-xl border-2 border-ink bg-beet px-4 py-2 font-display text-lg font-black text-white shadow-sticker-sm"
        >
          Sabzi Dash
        </Link>

        <ul className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "rounded-full border-2 px-4 py-2 font-bold transition-colors",
                  isActive(link.href)
                    ? "border-ink bg-pista"
                    : "border-transparent hover:border-ink",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink bg-mango px-4 py-2 font-bold shadow-sticker-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-sticker-press"
          >
            Cart
            <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-xs text-mango">
              {totalItems}
            </span>
          </Link>

          <div className="hidden items-center gap-2 sm:flex">
            {sessionUser ? (
              <>
                <span className="max-w-32 truncate font-bold" title={sessionUser.name}>
                  {sessionUser.name}
                </span>
                <Link
                  href={accountHref}
                  className="rounded-full border-2 border-ink bg-pista px-4 py-2 font-bold"
                >
                  {accountLabel}
                </Link>
                <form action={logout}>
                  <SubmitButton
                    pendingText="Signing out…"
                    className="min-h-11 px-4 py-2 text-sm"
                  >
                    Logout
                  </SubmitButton>
                </form>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-full border-2 border-ink px-4 py-2 font-bold"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="rounded-full border-2 border-ink bg-beet px-4 py-2 font-bold text-white"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((current) => !current)}
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-milk md:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              {open ? (
                <path
                  d="M4 4 L18 18 M18 4 L4 18"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 6 H19 M3 11 H19 M3 16 H19"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="flex flex-col gap-2 border-t-2 border-ink bg-mist px-6 py-4 md:hidden"
        >
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "block rounded-xl border-2 border-ink px-4 py-3 font-bold",
                  isActive(link.href) ? "bg-pista" : "bg-milk",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
          {sessionUser ? (
            <>
              <li className="px-4 py-2 font-bold">{sessionUser.name}</li>
              <li>
                <Link
                  href={accountHref}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl border-2 border-ink bg-pista px-4 py-3 font-bold"
                >
                  {accountLabel}
                </Link>
              </li>
              <li>
                <form action={logout}>
                  <SubmitButton pendingText="Signing out…" className="w-full">
                    Logout
                  </SubmitButton>
                </form>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl border-2 border-ink bg-milk px-4 py-3 font-bold"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl border-2 border-ink bg-beet px-4 py-3 font-bold text-white"
                >
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      )}
    </header>
  );
}
