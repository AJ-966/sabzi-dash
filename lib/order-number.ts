export function generateOrderNumber() {
  const timestamp = Date.now().toString(36);
  const randomDigits = Math.floor(Math.random() * 10_000)
    .toString()
    .padStart(4, "0");

  return `SD-${timestamp}-${randomDigits}`;
}
