export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);
}

export function getDiscount(price: number, mrp?: number) {
  if (!mrp || mrp <= price) {
    return null;
  }

  return Math.round(((mrp - price) / mrp) * 100);
}

export function calculateOrderTotals(
  items: Array<{ price: number; quantity: number }>,
  coupon?: string
) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const couponDiscount = coupon?.trim().toUpperCase() === "KIRANA10" ? Math.round(subtotal * 0.1) : 0;
  const taxable = Math.max(0, subtotal - couponDiscount);
  const taxes = Math.round(taxable * 0.05);
  const delivery = taxable >= 999 || taxable === 0 ? 0 : 49;
  const total = taxable + taxes + delivery;

  return {
    subtotal,
    couponDiscount,
    taxes,
    delivery,
    total
  };
}
