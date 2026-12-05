import { requireRider } from "@/lib/authz";

export default async function RiderPage() {
  const session = await requireRider("/rider");

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <h1 className="font-display text-3xl font-black">
        Welcome, {session.user.name}
      </h1>
    </main>
  );
}
