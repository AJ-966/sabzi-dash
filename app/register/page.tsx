import type { Metadata } from "next";
import Link from "next/link";
import { getSafeCallbackUrl } from "@/lib/auth-redirect";
import RegisterForm from "./RegisterForm";

export const metadata: Metadata = {
  title: "Create an account",
};

export default async function RegisterPage({
  searchParams,
}: PageProps<"/register">) {
  const { callbackUrl } = await searchParams;
  const safeCallbackUrl = getSafeCallbackUrl(callbackUrl);

  return (
    <main className="mx-auto flex w-full max-w-lg flex-col gap-5 px-6 py-10">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-black">Create your account</h1>
        <p className="text-muted">Sign up to keep your groceries close.</p>
      </header>
      <RegisterForm callbackUrl={safeCallbackUrl} />
      <p className="text-center">
        Already have an account?{" "}
        <Link className="font-bold text-berry underline" href="/login">
          Log in
        </Link>
      </p>
    </main>
  );
}
