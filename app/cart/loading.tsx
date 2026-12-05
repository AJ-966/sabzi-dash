export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading cart"
      className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10"
    >
      <div className="h-10 w-48 animate-pulse rounded-xl bg-ink/15" />
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-4">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="sticker-card h-36 animate-pulse bg-milk" />
          ))}
        </div>
        <div className="sticker-card h-64 animate-pulse bg-milk" />
      </div>
    </main>
  );
}
