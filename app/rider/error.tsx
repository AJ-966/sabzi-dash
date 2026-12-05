"use client";

import Button from "@/components/Button";

export default function RiderError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col items-start gap-4 px-6 py-16">
      <h1 className="font-display text-2xl font-black">
        We couldn&apos;t load your rider dashboard.
      </h1>
      <p className="text-muted">Please try again in a moment.</p>
      <Button onClick={reset}>Try again</Button>
    </main>
  );
}
