import { createFileRoute, Link } from "@tanstack/react-router";
import { PRODUCTS } from "@/lib/catalog";
import { PageHeader } from "@/components/site/PageHeader";
import { MeasurementsTable } from "@/components/site/SizeGuide";
import { pageMeta } from "@/components/site/headMeta";

export const Route = createFileRoute("/guia-de-tamanhos")({
  head: () => ({ meta: pageMeta("Guia de tamanhos", "Medidas de cada guarda-chuva e como escolher o tamanho certo antes de comprar.") }),
  component: SizeGuidePage,
});

const SIZES = [
  ["Infantil", "Para crianças"],
  ["P", "Pequeno"],
  ["M", "Médio"],
  ["G", "Grande"],
  ["GG", "Extra grande"],
  ["XL", "Tamanho especial"],
] as const;

function SizeGuidePage() {
  return (
    <>
      <PageHeader title="Guia de tamanhos" subtitle="Cada modelo tem medidas próprias. Confira abaixo antes de escolher." />
      <div className="mx-auto max-w-5xl space-y-10 px-4">
        <section className="rounded-2xl bg-secondary/60 p-6">
          <h2 className="text-2xl font-semibold text-wine">Como medir</h2>
          <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
            <li><strong className="text-foreground">Diâmetro:</strong> distância de uma ponta à outra da cobertura aberta.</li>
            <li><strong className="text-foreground">Altura da cortina:</strong> da borda da cobertura até a barra da cortina.</li>
            <li><strong className="text-foreground">Altura total:</strong> do topo da cobertura até a barra, com o modelo aberto.</li>
            <li><strong className="text-foreground">Altura do usuário:</strong> compare com a altura total para a cortina não arrastar no chão.</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {SIZES.map(([s, d]) => (
              <span key={s} className="rounded-full border border-border bg-card px-3 py-1 text-xs"><strong>{s}</strong> · {d}</span>
            ))}
          </div>
        </section>
        <section className="grid gap-6 md:grid-cols-2">
          {PRODUCTS.map((p) => (
            <div key={p.slug} className="flex gap-4">
              <img src={p.images[0]} alt="" loading="lazy" className="h-28 w-22 shrink-0 rounded-xl object-cover" />
              <div className="flex-1">
                <Link to="/produto/$slug" params={{ slug: p.slug }} className="font-display text-lg font-semibold hover:text-primary">{p.name}</Link>
                <div className="mt-2 [&_a]:hidden">
                  <MeasurementsTable product={p} />
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
