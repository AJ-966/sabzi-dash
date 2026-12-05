import { z } from "zod";

const localUrlSchema = z
  .string()
  .max(2048)
  .refine((value) => value.startsWith("/") && !value.startsWith("//"));

export function getSafeCallbackUrl(value: unknown): string | undefined {
  const parsed = localUrlSchema.safeParse(value);
  if (!parsed.success) return undefined;

  const destination = new URL(parsed.data, "http://localhost");
  if (destination.origin !== "http://localhost") return undefined;

  return `${destination.pathname}${destination.search}${destination.hash}`;
}
