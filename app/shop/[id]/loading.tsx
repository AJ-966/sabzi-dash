export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading product"
      className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-10 md:grid-cols-2"
    >
      <div className="sticker-card aspect-[4/3] animate-pulse bg-milk" />
      <div className="flex flex-col gap-4">
        <div className="h-10 w-3/4 animate-pulse rounded-xl bg-ink/15" />
        <div className="h-6 w-1/3 animate-pulse rounded-xl bg-ink/15" />
        <div className="h-24 animate-pulse rounded-xl bg-ink/15" />
      </div>
    </main>
  );
}
