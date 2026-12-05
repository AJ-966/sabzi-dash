import { requireAdmin } from "@/lib/authz";

export default async function AdminPage() {
  await requireAdmin("/admin");

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-10">
      <h1 className="font-display text-3xl font-black">Admin dashboard</h1>
    </main>
  );
}
