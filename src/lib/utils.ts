export function formatPrice(amount: number): string {
  return `Rs ${amount.toLocaleString("en-PK")}`;
}


export function calculateDiscount(price: number, compareAtPrice?: number) {
  if (!compareAtPrice || compareAtPrice <= price) return null;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}