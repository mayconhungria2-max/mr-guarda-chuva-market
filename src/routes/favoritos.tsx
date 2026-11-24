import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { getProduct, type Product } from "@/lib/catalog";
import { useShop } from "@/lib/shop-store";
import { PageHeader } from "@/components/site/PageHeader";
import { ProductGrid } from "@/components/site/ProductCard";
import { pageMeta } from "@/components/site/headMeta";

export const Route = createFileRoute("/favoritos")({
  head: () => ({ meta: pageMeta("Favoritos", "Os guarda-chuvas que você salvou para ver depois.", { noindex: true }) }),
  component: FavoritesPage,
});

function FavoritesPage() {
  const { favorites } = useShop();
  const products = favorites.map(getProduct).filter((p): p is Product => !!p);
  return (
    <>
      <PageHeader title="Favoritos" subtitle="Salve os modelos que você gostou tocando no coração." />
      <div className="mx-auto max-w-7xl px-4">
        {products.length ? (
          <ProductGrid products={products} />
        ) : (
          <div className="mx-auto max-w-md py-10 text-center">
            <Heart className="mx-auto h-12 w-12 text-primary" />
            <p className="mt-4 font-display text-2xl">Nenhum favorito ainda</p>
            <Link to="/categorias" className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground">Explorar a loja</Link>
          </div>
        )}
      </div>
    </>
  );
}
