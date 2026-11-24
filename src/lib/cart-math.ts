import { STORE } from "./store-config";

export type CartLine = { unitPrice: number; quantity: number };

export function subtotalOf(lines: CartLine[]) {
  return round(lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0));
}

export function findCoupon(code: string) {
  const key = code.trim().toUpperCase();
  const coupon = STORE.coupons[key];
  return coupon ? { code: key, ...coupon } : null;
}

export function couponDiscount(subtotal: number, code: string | null) {
  if (!code) return 0;
  const c = findCoupon(code);
  return c ? round((subtotal * c.percent) / 100) : 0;
}

export function pixDiscount(amount: number) {
  return round((amount * STORE.pixDiscountPercent) / 100);
}

export function hasFreeShipping(subtotalAfterDiscount: number) {
  return subtotalAfterDiscount >= STORE.freeShippingFrom;
}

function round(n: number) {
  return Math.round(n * 100) / 100;
}
