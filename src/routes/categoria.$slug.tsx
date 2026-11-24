import { createFileRoute, notFound } from "@tanstack/react-router";
import { getCategory } from "@/lib/catalog";
import { PageHeader } from "@/components/site/PageHeader";
import { ProductListing, parseListingSearch } from "@/components/site/ProductListing";

export const Route = createFileRoute("/categoria/$slug")({
  validateSearch: parseListingSearch,
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    const name = loaderData?.category.name ?? "Categoria";
    return {
      meta: [
        { title: `${name} — Mr Guarda Chuva` },
        { name: "description", content: `Compre ${name.toLowerCase()} na Mr Guarda Chuva. Filtre por cor, tamanho, público e preço.` },
        { property: "og:title", content: `${name} — Mr Guarda Chuva` },
        { property: "og:description", content: `${name} com Pix, cartão e boleto.` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const search = Route.useSearch();
  return (
    <>
      <PageHeader title={category.name} />
      <div className="mx-auto max-w-7xl px-4">
        <ProductListing filters={search} categoria={category.slug} />
      </div>
    </>
  );
}
