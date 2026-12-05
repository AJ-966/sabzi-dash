export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading dashboard"
      className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10"
    >
      <div className="h-10 w-64 animate-pulse rounded-xl bg-ink/15" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sticker-card h-24 animate-pulse bg-milk" />
        <div className="sticker-card h-24 animate-pulse bg-milk" />
      </div>
      <div className="sticker-card h-64 animate-pulse bg-milk" />
    </main>
  );
}
