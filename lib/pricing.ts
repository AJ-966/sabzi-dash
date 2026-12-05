export const DELIVERY_FEE = 150;
export const FREE_DELIVERY_ABOVE = 2000;

export function calculateTotals(subtotal: number) {
  const deliveryFee =
    subtotal === 0 || subtotal > FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;

  return {
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
  };
}
