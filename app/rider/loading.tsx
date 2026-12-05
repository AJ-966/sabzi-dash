export default function RiderLoading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading rider dashboard"
      className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10"
    >
      <div className="h-10 w-64 animate-pulse rounded-xl bg-ink/15" />
      <div className="grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="sticker-card h-28 animate-pulse bg-milk" />
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 2 }, (_, index) => (
          <div key={index} className="sticker-card h-56 animate-pulse bg-milk" />
        ))}
      </div>
    </main>
  );
}
