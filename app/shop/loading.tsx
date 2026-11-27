// Shown instantly while the shop route loads.
export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading products"
      className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10"
    >
      <div className="h-12 w-56 animate-pulse rounded-xl bg-ink/15" />
      <div className="sticker-card h-40 animate-pulse bg-milk" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="sticker-card h-72 animate-pulse bg-milk" />
        ))}
      </div>
    </main>
  );
}
