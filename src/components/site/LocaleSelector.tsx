import { Globe } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { COUNTRIES, LANG_LABELS, type Currency, type Lang } from "@/lib/locale";
import { useLocale } from "./LocaleProvider";

const CURRENCIES: Currency[] = ["BRL", "EUR", "USD", "GBP"];

export function LocaleSelector() {
  const { prefs, setPrefs } = useLocale();
  const [open, setOpen] = useState(false);
  const [country, setCountry] = useState(prefs.country);
  const [lang, setLang] = useState<Lang>(prefs.lang);
  const [currency, setCurrency] = useState<Currency>(prefs.currency);
  const countryValue = COUNTRIES.some((c) => c.code === country) ? country : "OTHER";

  function openDialog() {
    setCountry(prefs.country); setLang(prefs.lang); setCurrency(prefs.currency); setOpen(true);
  }
  function pickCountry(code: string) {
    setCountry(code);
    const c = COUNTRIES.find((x) => x.code === code);
    if (c) { setLang(c.lang); setCurrency(c.currency); }
  }

  return (
    <>
      <button type="button" onClick={openDialog} aria-label="Idioma e país" className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 hover:bg-wine-foreground/10">
        <Globe aria-hidden="true" className="h-3.5 w-3.5" />
        <span data-no-translate>{prefs.country === "OTHER" ? "🌐" : prefs.country} · {prefs.currency}</span>
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-sm">
          <DialogTitle>Idioma e país</DialogTitle>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setPrefs({ country: countryValue, lang, currency }); setOpen(false); }}>
            <label className="block text-sm">
              <span className="mb-1 block font-medium">País</span>
              <select value={countryValue} onChange={(e) => pickCountry(e.target.value)} className="h-10 w-full rounded-xl border border-input bg-card px-3" data-no-translate>
                {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
              </select>
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium">Idioma</span>
              <select value={lang} onChange={(e) => setLang(e.target.value as Lang)} className="h-10 w-full rounded-xl border border-input bg-card px-3" data-no-translate>
                {(Object.keys(LANG_LABELS) as Lang[]).map((l) => <option key={l} value={l}>{LANG_LABELS[l]}</option>)}
              </select>
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium">Moeda dos preços</span>
              <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className="h-10 w-full rounded-xl border border-input bg-card px-3" data-no-translate>
                {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <p className="text-xs text-muted-foreground">Valores em outras moedas são aproximados. O pagamento é sempre cobrado em reais (BRL).</p>
            <button type="submit" className="h-11 w-full rounded-full bg-primary font-semibold text-primary-foreground">Salvar</button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
