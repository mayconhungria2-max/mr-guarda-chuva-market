import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Sparkles } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { ProductCard } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { getProduct } from "@/lib/catalog";
import { recommendUmbrella, type Recommendation } from "@/lib/recommend.functions";

export const Route = createFileRoute("/recomendar")({
  head: () => ({
    meta: [
      { title: "Qual guarda-chuva é o ideal para você? — Mr Guarda Chuva" },
      { name: "description", content: "Conte para que você precisa do guarda-chuva e receba uma recomendação do nosso catálogo." },
      { property: "og:title", content: "Recomendação personalizada — Mr Guarda Chuva" },
      { property: "og:description", content: "Descreva seu uso e descubra o guarda-chuva perfeito." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RecommendPage,
});

const EXAMPLES = [
  "Ando de moto e preciso de algo que caiba na mochila",
  "Presente para minha filha de 6 anos",
  "Moro numa cidade com muito vento",
  "Quero me proteger do sol e da chuva",
];

function RecommendPage() {
  const recommend = useServerFn(recommendUmbrella);
  const [need, setNeed] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [items, setItems] = useState<Recommendation[]>([]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (need.trim().length < 5) return setError("Conte um pouco mais sobre como você vai usar.");
    setLoading(true);
    setError(undefined);
    try {
      const r = await recommend({ data: { need } });
      setItems(r.items);
      if (r.error) setError(r.error);
      else if (!r.items.length) setError("Não encontrei um produto ideal. Tente descrever de outro jeito.");
    } catch {
      setError("Não consegui recomendar agora. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHeader title="Qual guarda-chuva é o ideal para você?" crumb="Recomendação" />
      <div className="mx-auto max-w-3xl px-4 pb-16">
        <form onSubmit={submit} className="space-y-3 rounded-2xl border border-border bg-card p-5">
          <label htmlFor="need" className="text-sm font-medium">Para que você precisa do guarda-chuva?</label>
          <Textarea id="need" value={need} maxLength={600} rows={4} onChange={(e) => setNeed(e.target.value)}
            placeholder="Ex.: vou usar no dia a dia para ir ao trabalho de ônibus e quero algo leve" />
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (
              <button type="button" key={ex} onClick={() => setNeed(ex)}
                className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground hover:bg-muted">{ex}</button>
            ))}
          </div>
          <Button type="submit" disabled={loading} className="w-full sm:w-auto">
            <Sparkles className="h-4 w-4" /> {loading ? "Pensando…" : "Recomendar"}
          </Button>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </form>
        {items.length ? (
          <section className="mt-8 space-y-6" aria-live="polite">
            <h2 className="text-lg font-semibold">Nossas sugestões para você</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((it) => {
                const p = getProduct(it.slug);
                return p ? (
                  <div key={it.slug} className="space-y-2">
                    <ProductCard product={p} />
                    <p className="text-sm text-muted-foreground">{it.reason}</p>
                  </div>
                ) : null;
              })}
            </div>
            <Link to="/busca" search={{}} className="text-sm text-primary underline">Ver todo o catálogo</Link>
          </section>
        ) : null}
      </div>
    </>
  );
}
