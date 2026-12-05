"use client";

import "./globals.css";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-mist text-ink">
        <main className="mx-auto flex w-full max-w-2xl flex-col items-start gap-4 px-6 py-16">
          <h1 className="font-display text-2xl font-black">
            Sabzi Dash is having a moment.
          </h1>
          <p className="text-muted">
            Something went wrong. Please try again.
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-xl border-2 border-ink bg-mango px-5 py-3 font-bold shadow-sticker-sm"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
