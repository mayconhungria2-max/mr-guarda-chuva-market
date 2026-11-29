import { describe, expect, it } from "vitest";
import { detectLocale, formatEstimate, parseSavedPrefs } from "@/lib/locale";

describe("visitor locale", () => {
  it("maps the requested countries to language and currency", () => {
    expect(detectLocale("BR", [])).toMatchObject({ lang: "pt-BR", currency: "BRL" });
    expect(detectLocale("ES", [])).toMatchObject({ lang: "es", currency: "EUR" });
    expect(detectLocale("PT", [])).toMatchObject({ lang: "pt-PT", currency: "EUR" });
    expect(detectLocale("IT", [])).toMatchObject({ lang: "it", currency: "EUR" });
    expect(detectLocale("FR", [])).toMatchObject({ lang: "fr", currency: "EUR" });
    expect(detectLocale("DE", [])).toMatchObject({ lang: "de", currency: "EUR" });
    expect(detectLocale("US", [])).toMatchObject({ lang: "en", currency: "USD" });
  });
  it("uses the browser language for other countries", () => {
    expect(detectLocale("JP", ["fr-CA"]).lang).toBe("fr");
    expect(detectLocale("JP", ["ja"]).lang).toBe("en");
  });
  it("never converts BRL and needs a valid rate", () => {
    expect(formatEstimate(319.9, "BRL", 1, "pt-BR")).toBeNull();
    expect(formatEstimate(319.9, "EUR", undefined, "es")).toBeNull();
    expect(formatEstimate(100, "USD", 0.2, "en")).toBe("$20.00");
  });
  it("keeps a manual choice flag only when saved as manual", () => {
    expect(parseSavedPrefs({ country: "ES", lang: "es", currency: "EUR", manual: true })?.manual).toBe(true);
    expect(parseSavedPrefs({ country: "ES", lang: "xx", currency: "EUR" })).toBeNull();
  });
});
