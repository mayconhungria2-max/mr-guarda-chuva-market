import { createFileRoute, Link } from "@tanstack/react-router";
import { Umbrella } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/categorias")({
  head: () => ({
    meta: [
      { title: "Categorias de guarda-chuvas — Mr Guarda Chuva" },
      { name: "description", content: "Com cortina, tradicionais, transparentes, infantis, femininos, masculinos, automáticos, compactos, invertidos, anti-vento, proteção UV e premium." },
      { property: "og:title", content: "Categorias — Mr Guarda Chuva" },
      { property: "og:description", content: "Encontre o guarda-chuva ideal por categoria." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <>
      <PageHeader title="Categorias" subtitle="Escolha por estilo, público ou função." />
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 md:grid-cols-3 lg:grid-cols-4">
        {CATEGORIES.map((c) => {
          const n = PRODUCTS.filter((p) => p.categories.includes(c.slug)).length;
          return (
            <li key={c.slug}>
              <Link to="/categoria/$slug" params={{ slug: c.slug }} className="group block overflow-hidden rounded-2xl border border-border bg-card">
                {c.image ? (
                  <img src={c.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                ) : (
                  <span className="flex aspect-[4/3] w-full items-center justify-center bg-secondary"><Umbrella className="h-10 w-10 text-primary" /></span>
                )}
                <span className="block p-3">
                  <span className="block font-display text-lg font-semibold leading-tight">{c.name}</span>
                  <span className="text-xs text-muted-foreground">{n ? `${n} ${n === 1 ? "produto" : "produtos"}` : "Em breve"}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
