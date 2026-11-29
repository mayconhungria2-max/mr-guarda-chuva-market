import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getVisitorCountry } from "@/lib/geo.functions";
import { detectLocale, formatEstimate, parseSavedPrefs, type Currency, type Lang, type LocalePrefs } from "@/lib/locale";

const PREF_KEY = "mgc-locale-v1";
const RATE_KEY = "mgc-rates-v1";
const RATE_TTL = 6 * 60 * 60 * 1000;
const DICTS: Partial<Record<Lang, () => Promise<{ default: Record<string, string> }>>> = {
  en: () => import("@/i18n/en.json"),
  "pt-PT": () => import("@/i18n/pt-PT.json"),
};
/** Languages with a complete dictionary; the others fall back to English until translated. */
export const AVAILABLE_LANGS = Object.keys(DICTS).concat("pt-BR") as Lang[];
const effectiveLang = (l: Lang): Lang => (AVAILABLE_LANGS.includes(l) ? l : "en");

type Ctx = { prefs: LocalePrefs; lang: Lang; setPrefs: (p: Omit<LocalePrefs, "manual">) => void };
const LocaleContext = createContext<Ctx | null>(null);
const DEFAULT: LocalePrefs = { country: "BR", lang: "pt-BR", currency: "BRL", manual: false };

function readJSON(key: string): unknown {
  try { return JSON.parse(localStorage.getItem(key) ?? "null"); } catch { return null; }
}
function writeJSON(key: string, v: unknown) {
  try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* storage unavailable */ }
}

async function loadRate(currency: Currency): Promise<number | undefined> {
  if (currency === "BRL") return undefined;
  const cached = readJSON(RATE_KEY) as { at?: number; rates?: Record<string, number> } | null;
  if (cached?.at && Date.now() - cached.at < RATE_TTL && cached.rates?.[currency]) return cached.rates[currency];
  try {
    const r = await fetch("https://open.er-api.com/v6/latest/BRL");
    const j = (await r.json()) as { result?: string; rates?: Record<string, number> };
    if (j.result !== "success" || !j.rates) return cached?.rates?.[currency];
    writeJSON(RATE_KEY, { at: Date.now(), rates: j.rates });
    return j.rates[currency];
  } catch {
    return cached?.rates?.[currency];
  }
}

const PRICE_RE = /R\$\s?[\d.]+,\d{2}/g;
const ATTRS = ["placeholder", "aria-label", "alt", "title"] as const;

/** Translates rendered text in place, keeping the Portuguese original so React updates and language switches stay correct. */
function createTranslator(root: HTMLElement) {
  const origText = new WeakMap<Text, string>();
  const shownText = new WeakMap<Text, string>();
  const origAttr = new WeakMap<Element, Map<string, string>>();
  let dict: Record<string, string> | null = null;
  let fmt: ((brl: number) => string | null) | null = null;

  function render(pt: string) {
    const trimmed = pt.trim();
    if (!trimmed) return pt;
    let out = dict?.[trimmed] ?? trimmed;
    if (fmt) out = out.replace(PRICE_RE, (m) => {
      const n = Number(m.replace(/[^\d,]/g, "").replace(",", "."));
      const est = fmt?.(n);
      return est ? `≈ ${est}` : m;
    });
    if (out === trimmed) return pt;
    const lead = pt.slice(0, pt.indexOf(trimmed));
    const tail = pt.slice(pt.indexOf(trimmed) + trimmed.length);
    return lead + out + tail;
  }
  function textNode(n: Text) {
    const p = n.parentElement;
    if (!p || p.closest("script,style,[data-no-translate]")) return;
    const current = n.nodeValue ?? "";
    if (shownText.get(n) !== current) origText.set(n, current);
    const next = render(origText.get(n) ?? current);
    shownText.set(n, next);
    if (next !== current) n.nodeValue = next;
  }
  function element(el: Element) {
    if (el.closest("[data-no-translate]")) return;
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (v === null) continue;
      let map = origAttr.get(el);
      if (!map) { map = new Map(); origAttr.set(el, map); }
      const shown = map.get(`shown:${a}`);
      if (shown !== v) map.set(a, v);
      const next = render(map.get(a) ?? v);
      map.set(`shown:${a}`, next);
      if (next !== v) el.setAttribute(a, next);
    }
  }
  function walk(node: Node) {
    if (node.nodeType === Node.TEXT_NODE) return textNode(node as Text);
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    element(node as Element);
    const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n: Node | null;
    while ((n = w.nextNode())) {
      if (n.nodeType === Node.TEXT_NODE) textNode(n as Text);
      else element(n as Element);
    }
  }
  const obs = new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === "characterData") textNode(m.target as Text);
      else if (m.type === "attributes") element(m.target as Element);
      else m.addedNodes.forEach(walk);
    }
  });
  obs.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS] });
  return {
    set(d: Record<string, string> | null, f: ((brl: number) => string | null) | null) {
      dict = d; fmt = f; walk(root);
      const t = document.querySelector("title");
      if (t) walk(t);
    },
    stop: () => obs.disconnect(),
  };
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefsState] = useState<LocalePrefs>(DEFAULT);
  const fetchCountry = useServerFn(getVisitorCountry);
  const translator = useRef<ReturnType<typeof createTranslator> | null>(null);

  useEffect(() => {
    const saved = parseSavedPrefs(readJSON(PREF_KEY));
    if (saved?.manual) { setPrefsState(saved); return; }
    let cancelled = false;
    (async () => {
      let country: string | null = null;
      try { country = (await fetchCountry()).country; } catch { /* edge header missing */ }
      if (!country) {
        try {
          const r = await fetch("https://api.country.is/");
          const j = (await r.json()) as { country?: string };
          country = j.country ?? null;
        } catch { /* geolocation service unavailable */ }
      }
      if (cancelled) return;
      const next = { ...detectLocale(country ?? undefined, navigator.languages ?? [navigator.language]), manual: false };
      setPrefsState(next);
      writeJSON(PREF_KEY, next);
    })();
    return () => { cancelled = true; };
  }, [fetchCountry]);

  const lang = effectiveLang(prefs.lang);

  useEffect(() => {
    translator.current = createTranslator(document.body);
    return () => translator.current?.stop();
  }, []);

  useEffect(() => {
    let cancelled = false;
    document.documentElement.lang = lang;
    (async () => {
      const dict = DICTS[lang] ? (await DICTS[lang]!()).default : null;
      const rate = await loadRate(prefs.currency);
      if (cancelled) return;
      const fmt = rate ? (brl: number) => formatEstimate(brl, prefs.currency, rate, lang) : null;
      translator.current?.set(dict, fmt);
    })();
    return () => { cancelled = true; };
  }, [lang, prefs.currency]);

  const setPrefs = useCallback((p: Omit<LocalePrefs, "manual">) => {
    const next = { ...p, manual: true };
    setPrefsState(next);
    writeJSON(PREF_KEY, next);
  }, []);

  return <LocaleContext.Provider value={{ prefs, lang, setPrefs }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside LocaleProvider");
  return ctx;
}
