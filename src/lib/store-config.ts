// Store-wide settings. Values here are examples until the owner confirms them.
export const STORE = {
  name: "Mr Guarda Chuva",
  whatsappNumber: "5511957339174",
  whatsappDisplay: "(11) 95733-9174",
  installmentsMax: 6,
  pixDiscountPercent: 5,
  freeShippingFrom: 199,
  coupons: {
    PRIMEIRACOMPRA: { percent: 10, label: "10% na primeira compra" },
  } as Record<string, { percent: number; label: string }>,
  instagramHandle: "@mrguarda_chuva",
  instagramFollowers: "14,5 mil",
  social: {
    instagram: "https://instagram.com/mrguarda_chuva",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/",
  },
};

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${STORE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
