import Link from "next/link";

export default function ForbiddenPage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 px-6 py-16 text-center">
      <p className="font-mono text-sm font-bold uppercase tracking-widest text-beet">
        Access denied
      </p>
      <h1 className="font-display text-3xl font-black">This area is for admins</h1>
      <p className="text-muted">
        You don&apos;t have access to this page. Head back to your dashboard to
        continue shopping.
      </p>
      <Link
        className="rounded-xl border-2 border-ink bg-pista px-5 py-3 font-bold shadow-sticker transition-transform hover:-translate-y-0.5"
        href="/dashboard"
      >
        Go to your dashboard
      </Link>
    </main>
  );
}
