import { describe, expect, it } from "vitest";
import { PRODUCTS, hasMeasurements } from "@/lib/catalog";
import { couponDiscount, subtotalOf } from "@/lib/cart-math";
import { whatsappLink } from "@/lib/store-config";
import { parseSavedCart } from "@/lib/shop-store";

describe("store rules", () => {
  it("never shows measurements for a size without confirmed measurements", () => {
    const urbano = PRODUCTS.find((p) => p.slug === "guarda-chuva-cortina-urbano-preto");
    const size = urbano?.sizes[0];
    if (!size) throw new Error("Missing original product size");
    expect(hasMeasurements(size)).toBe(false);
  });

  it("keeps the supplier diameter of 36 in on the pink princess curtain umbrella", () => {
    const rosa = PRODUCTS.find((p) => p.slug === "guarda-chuva-cortina-princesa-rosa");
    expect(rosa?.sizes[0]?.measurements?.diametro).toBe("91 cm (36 pol.)");
  });

  it("sends customers to the store WhatsApp 11 95733-9174", () => {
    expect(whatsappLink()).toBe("https://wa.me/5511957339174");
  });

  it("applies coupon percent on the subtotal and ignores unknown codes", () => {
    const subtotal = subtotalOf([{ unitPrice: 189.9, quantity: 2 }]);
    expect(subtotal).toBe(379.8);
    expect(couponDiscount(subtotal, "primeiracompra")).toBe(37.98);
    expect(couponDiscount(subtotal, "NAOEXISTE")).toBe(0);
  });

  it("ignores malformed saved carts without losing valid original variants", () => {
    const valid = { slug: "guarda-chuva-compacto-automatico", color: "Preto", size: "Único", quantity: 2 };
    expect(parseSavedCart({ items: [valid] })).toEqual([]);
    expect(parseSavedCart([null, valid, { ...valid, quantity: -1 }, { ...valid, color: "cor inexistente" }])).toEqual([valid]);
  });
});

import { PRODUCTS as __P } from "@/lib/catalog";
describe("preço mínimo", () => {
  it("nenhum guarda-chuva custa menos de R$ 89,90", () => {
    for (const p of __P) expect(p.price).toBeGreaterThanOrEqual(89.9);
  });
});
