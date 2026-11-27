/** Format a number as Pakistani rupees, e.g. 1210 -> "Rs. 1,210". */
export function formatPrice(amount: number) {
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}
