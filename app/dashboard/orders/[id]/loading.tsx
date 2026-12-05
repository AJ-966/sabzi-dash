export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading order"
      className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-10"
    >
      <div className="h-10 w-56 animate-pulse rounded-xl bg-ink/15" />
      <div className="sticker-card h-36 animate-pulse bg-milk" />
      <div className="grid gap-5 md:grid-cols-2">
        <div className="sticker-card h-48 animate-pulse bg-milk" />
        <div className="sticker-card h-48 animate-pulse bg-milk" />
      </div>
    </main>
  );
}
