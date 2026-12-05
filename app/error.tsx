"use client";

import Button from "@/components/Button";

export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col items-start gap-4 px-6 py-16">
      <h1 className="font-display text-2xl font-black">
        We couldn&apos;t load this page.
      </h1>
      <p className="text-muted">Please try again in a moment.</p>
      <Button onClick={reset}>Try again</Button>
    </main>
  );
}
