import type { Metadata } from "next";
import { z } from "zod";
import Button from "@/components/Button";
import { ResetRiderPasswordForm } from "@/components/admin/RiderForms";
import { requireAdmin } from "@/lib/authz";
import { listRiders } from "@/lib/services/riders";

export const metadata: Metadata = {
  title: "Riders",
};

const riderPageQuerySchema = z.object({
  created: z.literal("1").optional(),
});

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function AdminRidersPage({
  searchParams,
}: PageProps<"/admin/riders">) {
  await requireAdmin();
  const rawSearch = await searchParams;
  const query = riderPageQuerySchema.parse({
    created: firstValue(rawSearch.created),
  });
  const riders = await listRiders();

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-black">Riders</h1>
          <p className="mt-1 text-muted">{riders.length} riders</p>
        </div>
        <Button href="/admin/riders/new">New rider</Button>
      </header>

      {query.created && (
        <p role="status" className="sticker-card p-4 font-bold text-berry">
          Rider created successfully.
        </p>
      )}

      {riders.length ? (
        <div className="overflow-x-auto rounded-2xl border-2 border-ink bg-milk">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="border-b-2 border-ink bg-pista">
              <tr>
                <th scope="col" className="p-3">Name</th>
                <th scope="col" className="p-3">Email</th>
                <th scope="col" className="p-3 text-right">Total orders</th>
                <th scope="col" className="p-3">Joined</th>
                <th scope="col" className="p-3">Reset password</th>
              </tr>
            </thead>
            <tbody>
              {riders.map((rider) => (
                <tr key={rider.id} className="border-b border-dashed border-ink/40 last:border-0">
                  <th scope="row" className="p-3 font-bold">{rider.name}</th>
                  <td className="p-3">{rider.email}</td>
                  <td className="p-3 text-right font-mono">{rider.totalOrders}</td>
                  <td className="p-3">{rider.createdAt.toLocaleDateString()}</td>
                  <td className="p-3">
                    <ResetRiderPasswordForm riderId={rider.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="sticker-card p-5 text-muted">No riders yet.</p>
      )}
    </main>
  );
}
