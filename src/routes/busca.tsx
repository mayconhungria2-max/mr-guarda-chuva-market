import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { ProductListing, parseListingSearch } from "@/components/site/ProductListing";

export const Route = createFileRoute("/busca")({
  validateSearch: parseListingSearch,
  head: () => ({
    meta: [
      { title: "Buscar guarda-chuvas — Mr Guarda Chuva" },
      { name: "description", content: "Busque guarda-chuvas por nome, cor, tamanho, tipo e público." },
      { property: "og:title", content: "Buscar — Mr Guarda Chuva" },
      { property: "og:description", content: "Encontre o guarda-chuva ideal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const search = Route.useSearch();
  return (
    <>
      <PageHeader title={search.q ? `Resultados para “${search.q}”` : "Todos os produtos"} crumb="Busca" />
      <div className="mx-auto max-w-7xl px-4">
        <ProductListing filters={search} />
      </div>
    </>
  );
}
