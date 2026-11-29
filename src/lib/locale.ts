// Visitor locale: language used for display and currency used only for estimated prices.
// Orders and payments are always charged in BRL.
export type Lang = "pt-BR" | "pt-PT" | "es" | "it" | "fr" | "de" | "en";
export type Currency = "BRL" | "EUR" | "USD" | "GBP";

export const LANG_LABELS: Record<Lang, string> = {
  "pt-BR": "Português (Brasil)",
  "pt-PT": "Português (Portugal)",
  es: "Español",
  it: "Italiano",
  fr: "Français",
  de: "Deutsch",
  en: "English",
};

export type CountryOption = { code: string; name: string; lang: Lang; currency: Currency };

export const COUNTRIES: CountryOption[] = [
  { code: "BR", name: "Brasil", lang: "pt-BR", currency: "BRL" },
  { code: "PT", name: "Portugal", lang: "pt-PT", currency: "EUR" },
  { code: "ES", name: "España", lang: "es", currency: "EUR" },
  { code: "IT", name: "Italia", lang: "it", currency: "EUR" },
  { code: "FR", name: "France", lang: "fr", currency: "EUR" },
  { code: "DE", name: "Deutschland", lang: "de", currency: "EUR" },
  { code: "US", name: "United States", lang: "en", currency: "USD" },
  { code: "GB", name: "United Kingdom", lang: "en", currency: "GBP" },
  { code: "OTHER", name: "Other / Outro", lang: "en", currency: "USD" },
];

const EURO = new Set(["AT", "BE", "CY", "EE", "FI", "GR", "HR", "IE", "LT", "LU", "LV", "MT", "NL", "SI", "SK"]);
const LANG_BY_COUNTRY: Record<string, Lang> = {
  BR: "pt-BR", PT: "pt-PT", AO: "pt-PT", MZ: "pt-PT", CV: "pt-PT",
  ES: "es", MX: "es", AR: "es", CO: "es", CL: "es", PE: "es", UY: "es", PY: "es", BO: "es", EC: "es", VE: "es",
  IT: "it", SM: "it", FR: "fr", BE: "fr", LU: "fr", MC: "fr", DE: "de", AT: "de", CH: "de", LI: "de",
};

function langFromBrowser(langs: readonly string[]): Lang | undefined {
  for (const raw of langs) {
    const l = raw.toLowerCase();
    if (l === "pt-br") return "pt-BR";
    if (l.startsWith("pt")) return "pt-PT";
    const base = l.slice(0, 2);
    if (base === "es" || base === "it" || base === "fr" || base === "de" || base === "en") return base;
  }
  return undefined;
}

/** Country decides first; the browser language is used when the country has no specific language. */
export function detectLocale(country: string | undefined, browserLangs: readonly string[]): { country: string; lang: Lang; currency: Currency } {
  const c = (country ?? "").toUpperCase();
  const known = COUNTRIES.find((x) => x.code === c);
  if (known) return { country: known.code, lang: known.lang, currency: known.currency };
  const lang = LANG_BY_COUNTRY[c] ?? langFromBrowser(browserLangs) ?? (c ? "en" : "pt-BR");
  const currency: Currency = !c ? "BRL" : EURO.has(c) || ["SM", "MC", "AT", "BE", "LU"].includes(c) ? "EUR" : "USD";
  return { country: c || "BR", lang, currency };
}

export type LocalePrefs = { country: string; lang: Lang; currency: Currency; manual: boolean };

export function parseSavedPrefs(value: unknown): LocalePrefs | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Record<string, unknown>;
  const lang = v["lang"];
  const currency = v["currency"];
  const country = v["country"];
  if (typeof lang !== "string" || !(lang in LANG_LABELS)) return null;
  if (currency !== "BRL" && currency !== "EUR" && currency !== "USD" && currency !== "GBP") return null;
  if (typeof country !== "string") return null;
  return { country, lang: lang as Lang, currency, manual: v["manual"] === true };
}

const NUMBER_LOCALE: Record<Lang, string> = { "pt-BR": "pt-BR", "pt-PT": "pt-PT", es: "es-ES", it: "it-IT", fr: "fr-FR", de: "de-DE", en: "en-US" };

/** Converts a BRL amount for display only; returns null when no rate is known. */
export function formatEstimate(brl: number, currency: Currency, rate: number | undefined, lang: Lang) {
  if (currency === "BRL" || !rate || !Number.isFinite(rate) || rate <= 0) return null;
  return new Intl.NumberFormat(NUMBER_LOCALE[lang], { style: "currency", currency }).format(brl * rate);
}

/** Parses "R$ 1.319,90" into 1319.9. */
export function parseBRL(text: string) {
  const m = /R\$\s?([\d.]+,\d{2})/.exec(text);
  if (!m?.[1]) return null;
  return Number(m[1].replace(/\./g, "").replace(",", "."));
}
