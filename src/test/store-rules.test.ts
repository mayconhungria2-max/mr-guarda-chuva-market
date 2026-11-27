import { describe, expect, it } from "vitest";
import { PRODUCTS, hasMeasurements, sizePrice } from "@/lib/catalog";
import { couponDiscount, subtotalOf } from "@/lib/cart-math";
import { whatsappLink } from "@/lib/store-config";
import { parseSavedCart } from "@/lib/shop-store";

describe("store rules", () => {
  it("uses the supplied Wiven offer only for the pink princess curtain umbrella", () => {
    const rosa = PRODUCTS.find((p) => p.slug === "guarda-chuva-cortina-princesa-rosa");
    expect(rosa?.checkoutUrl).toBe("https://checkout.wiven.com.br/checkout/cmwwyjqb13mqg01olzrohwkj5?offer=QZ9I9B1");
    expect(PRODUCTS.filter((p) => p.checkoutUrl).map((p) => p.slug)).toEqual(["guarda-chuva-cortina-princesa-rosa"]);
  });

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

describe("preço mínimo", () => {
  it("nenhum guarda-chuva custa menos de R$ 89,90", () => {
    for (const p of PRODUCTS) expect(p.price).toBeGreaterThanOrEqual(89.9);
  });
});

describe("preços definidos para os guarda-chuvas", () => {
  const specialSlugs = new Set([
    "guarda-chuva-infantil-nuvens",
    ...PRODUCTS.filter((p) => p.features.includes("com-cortina")).map((p) => p.slug),
  ]);

  it("adultos com cortina custam R$ 319,90 em todas as opções", () => {
    const adults = PRODUCTS.filter((p) => p.features.includes("com-cortina") && !p.audience.includes("infantil"));
    expect(adults).toHaveLength(6);
    for (const product of adults) {
      expect(product.price).toBe(319.9);
      for (const size of product.sizes) expect(sizePrice(product, size)).toBe(319.9);
    }
  });

  it("infantis com cortina custam R$ 249,90 em todas as opções", () => {
    const kids = PRODUCTS.filter((p) => p.features.includes("com-cortina") && p.audience.includes("infantil"));
    expect(kids).toHaveLength(2);
    for (const product of kids) {
      expect(product.price).toBe(249.9);
      for (const size of product.sizes) expect(sizePrice(product, size)).toBe(249.9);
    }
  });

  it("infantil de três cores custa R$ 89,90 em amarelo, azul e lilás", () => {
    const product = PRODUCTS.find((p) => p.slug === "guarda-chuva-infantil-nuvens");
    if (!product) throw new Error("Infantil de três cores ausente");
    expect(product.colors.map((c) => c.name)).toEqual(["Amarelo", "Azul", "Lilás"]);
    expect(product.price).toBe(89.9);
    for (const size of product.sizes) expect(sizePrice(product, size)).toBe(89.9);
  });

  it.each([
    "tradicionais", "transparentes", "femininos", "masculinos", "automaticos",
    "compactos", "invertidos", "resistentes-ao-vento", "protecao-uv",
  ])("categoria %s custa R$ 119,90 sem sobrescrever os modelos especiais", (category) => {
    const products = PRODUCTS.filter((p) => p.categories.includes(category) && !specialSlugs.has(p.slug));
    expect(products.length).toBeGreaterThan(0);
    for (const product of products) {
      expect(product.price).toBe(119.9);
      for (const size of product.sizes) expect(sizePrice(product, size)).toBe(119.9);
    }
  });

  it("preços riscados existentes são maiores que o preço de venda", () => {
    for (const product of PRODUCTS) {
      if (product.compareAtPrice !== undefined) expect(product.compareAtPrice).toBeGreaterThan(product.price);
    }
  });

  it("sacola salva usa preços atuais para calcular o subtotal", () => {
    const saved = parseSavedCart([
      { slug: "guarda-chuva-compacto-automatico", color: "Preto", size: "Único", quantity: 2 },
      { slug: "capa-guarda-chuva-infantil-aranha", color: "Vermelho", size: "Infantil", quantity: 1 },
      { slug: "guarda-chuva-infantil-nuvens", color: "Azul", size: "Infantil", quantity: 1 },
    ]);
    expect(saved).toHaveLength(3);
    const resolved = saved.map((item) => {
      const product = PRODUCTS.find((p) => p.slug === item.slug);
      if (!product) throw new Error("Produto da sacola ausente");
      return { unitPrice: sizePrice(product, product.sizes.find((s) => s.label === item.size)), quantity: item.quantity };
    });
    expect(resolved.map((i) => i.unitPrice)).toEqual([119.9, 249.9, 89.9]);
    expect(subtotalOf(resolved)).toBe(579.6);
  });
});
