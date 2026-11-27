import type { Metadata } from "next";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col items-center gap-6 px-6 py-20 text-center">
      <p className="rotate-3 rounded-2xl border-2 border-ink bg-mango px-6 py-3 font-display text-6xl font-black shadow-sticker">
        404
      </p>
      <h1 className="font-display text-3xl font-black">
        This aisle is empty
      </h1>
      <p className="max-w-md text-lg leading-relaxed text-muted">
        We could not find the page or product you were looking for. It may have
        sold out or moved to another shelf.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href="/">Back to home</Button>
        <Button href="/shop" variant="light">
          Browse all products
        </Button>
      </div>
    </main>
  );
}
