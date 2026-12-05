import type { Metadata } from "next";
import Link from "next/link";
import { getSafeCallbackUrl } from "@/lib/auth-redirect";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Log in",
};

export default async function LoginPage({
  searchParams,
}: PageProps<"/login">) {
  const { callbackUrl } = await searchParams;
  const safeCallbackUrl = getSafeCallbackUrl(callbackUrl);

  return (
    <main className="mx-auto flex w-full max-w-lg flex-col gap-5 px-6 py-10">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-black">Welcome back</h1>
        <p className="text-muted">Log in to your Sabzi Dash account.</p>
      </header>
      <LoginForm callbackUrl={safeCallbackUrl} />
      <p className="text-center">
        New to Sabzi Dash?{" "}
        <Link className="font-bold text-berry underline" href="/register">
          Create an account
        </Link>
      </p>
    </main>
  );
}
