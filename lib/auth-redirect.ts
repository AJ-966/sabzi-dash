export function getSafeCallbackUrl(value: unknown): string | undefined {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) {
    return undefined;
  }

  const destination = new URL(value, "http://localhost");
  if (destination.origin !== "http://localhost") return undefined;

  return `${destination.pathname}${destination.search}${destination.hash}`;
}
