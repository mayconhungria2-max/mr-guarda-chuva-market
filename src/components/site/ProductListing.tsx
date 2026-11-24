import { useNavigate } from "@tanstack/react-router";
import { SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import {
  AUDIENCE_LABELS,
  FEATURE_LABELS,
  PRODUCTS,
  allColors,
  allSizes,
  filterProducts,
  type Audience,
  type Feature,
  type ProductFilters,
  type Sort,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { ProductGrid } from "./ProductCard";

export const SORT_LABELS: Record<Sort, string> = {
  relevancia: "Relevância",
  "mais-vendidos": "Mais vendidos",
  novidades: "Novidades",
  "menor-preco": "Menor preço",
  "maior-preco": "Maior preço",
};
const PRICE_LABELS = { "ate-100": "Até R$ 100", "100-200": "R$ 100 a R$ 200", "acima-200": "Acima de R$ 200" } as const;

export function parseListingSearch(s: Record<string, unknown>): ProductFilters {
  const str = (v: unknown) => (typeof v === "string" && v.length > 0 ? v : undefined);
  const out: ProductFilters = {};
  const q = str(s["q"]);
  if (q) out.q = q;
  const tipo = str(s["tipo"]);
  if (tipo && tipo in FEATURE_LABELS) out.tipo = tipo as Feature;
  const publico = str(s["publico"]);
  if (publico && publico in AUDIENCE_LABELS) out.publico = publico as Audience;
  const cor = str(s["cor"]);
  if (cor) out.cor = cor;
  const tamanho = str(s["tamanho"]);
  if (tamanho) out.tamanho = tamanho;
  const preco = str(s["preco"]);
  if (preco && preco in PRICE_LABELS) out.preco = preco as ProductFilters["preco"];
  const ordem = str(s["ordem"]);
  if (ordem && ordem in SORT_LABELS) out.ordem = ordem as Sort;
  return out;
}

type Props = { filters: ProductFilters; categoria?: string; hideFeature?: Feature };

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3 py-1.5 text-xs transition",
        active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary",
      )}
    >
      {children}
    </button>
  );
}

export function ProductListing({ filters, categoria }: Props) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const base = useMemo(() => (categoria ? PRODUCTS.filter((p) => p.categories.includes(categoria)) : PRODUCTS), [categoria]);
  const results = useMemo(() => filterProducts(base, filters), [base, filters]);
  const colors = useMemo(() => allColors().filter((c) => base.some((p) => p.colors.some((x) => x.name === c))), [base]);
  const sizes = useMemo(() => allSizes().filter((s) => base.some((p) => p.sizes.some((x) => x.label === s))), [base]);

  function go(search: (prev: ProductFilters) => ProductFilters) {
    navigate({ to: ".", search, replace: true, resetScroll: false } as unknown as Parameters<typeof navigate>[0]);
  }
  function set<K extends keyof ProductFilters>(key: K, value: ProductFilters[K] | undefined) {
    go((prev) => ({ ...prev, [key]: prev[key] === value ? undefined : value }));
  }
  const activeCount = (["tipo", "publico", "cor", "tamanho", "preco"] as const).filter((k) => filters[k]).length;

  const panel = (
    <div className="space-y-6">
      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tipo</legend>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(FEATURE_LABELS) as Feature[]).filter((f) => base.some((p) => p.features.includes(f))).map((f) => (
            <Chip key={f} active={filters.tipo === f} onClick={() => set("tipo", f)}>{FEATURE_LABELS[f]}</Chip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Público</legend>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(AUDIENCE_LABELS) as Audience[]).filter((a) => base.some((p) => p.audience.includes(a))).map((a) => (
            <Chip key={a} active={filters.publico === a} onClick={() => set("publico", a)}>{AUDIENCE_LABELS[a]}</Chip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Cor</legend>
        <div className="flex flex-wrap gap-2">
          {colors.map((c) => (
            <Chip key={c} active={filters.cor === c} onClick={() => set("cor", c)}>{c}</Chip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tamanho</legend>
        <div className="flex flex-wrap gap-2">
          {sizes.map((s) => (
            <Chip key={s} active={filters.tamanho === s} onClick={() => set("tamanho", s)}>{s}</Chip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Preço</legend>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(PRICE_LABELS) as (keyof typeof PRICE_LABELS)[]).map((p) => (
            <Chip key={p} active={filters.preco === p} onClick={() => set("preco", p)}>{PRICE_LABELS[p]}</Chip>
          ))}
        </div>
      </fieldset>
      {activeCount > 0 ? (
        <button
          type="button"
          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          onClick={() => go((prev) => ({ q: prev.q, ordem: prev.ordem }))}
        >
          Limpar filtros
        </button>
      ) : null}
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block">{panel}</aside>
      <div>
        <div className="mb-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" /> Filtrar{activeCount ? ` (${activeCount})` : ""}
          </button>
          <p className="hidden text-sm text-muted-foreground lg:block">{results.length} {results.length === 1 ? "produto" : "produtos"}</p>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Ordenar</span>
            <select
              value={filters.ordem ?? "relevancia"}
              onChange={(e) => set("ordem", e.target.value === "relevancia" ? undefined : (e.target.value as Sort))}
              className="h-9 rounded-full border border-border bg-card px-3 text-sm"
            >
              {(Object.keys(SORT_LABELS) as Sort[]).map((s) => (
                <option key={s} value={s}>{SORT_LABELS[s]}</option>
              ))}
            </select>
          </label>
        </div>
        <p className="mb-4 text-sm text-muted-foreground lg:hidden">{results.length} {results.length === 1 ? "produto" : "produtos"}</p>
        {results.length ? (
          <ProductGrid products={results} />
        ) : (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center">
            <p className="font-display text-xl">Nenhum produto encontrado</p>
            <p className="mt-1 text-sm text-muted-foreground">Tente remover algum filtro ou buscar por outro termo.</p>
          </div>
        )}
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filtros">
          <button type="button" aria-label="Fechar filtros" className="absolute inset-0 bg-foreground/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-background p-5 pb-8">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-2xl">Filtros</h2>
              <button type="button" aria-label="Fechar" onClick={() => setOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary"><X className="h-4 w-4" /></button>
            </div>
            {panel}
            <button type="button" onClick={() => setOpen(false)} className="mt-6 h-12 w-full rounded-full bg-primary font-semibold text-primary-foreground">
              Ver {results.length} {results.length === 1 ? "produto" : "produtos"}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
