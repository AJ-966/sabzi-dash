import type { Metadata } from "next";
import { CreateRiderForm } from "@/components/admin/RiderForms";
import { requireAdmin } from "@/lib/authz";

export const metadata: Metadata = {
  title: "New rider",
};

export default async function NewRiderPage() {
  await requireAdmin();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-6 py-10">
      <header>
        <h1 className="font-display text-3xl font-black">New rider</h1>
        <p className="mt-1 text-muted">Create a rider account.</p>
      </header>
      <CreateRiderForm />
    </main>
  );
}
