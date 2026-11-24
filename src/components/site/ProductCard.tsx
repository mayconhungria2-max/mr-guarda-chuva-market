import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/catalog";
import { formatBRL, installmentText } from "@/lib/format";
import { STORE } from "@/lib/store-config";
import { useShop } from "@/lib/shop-store";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { isFavorite, toggleFavorite } = useShop();
  const fav = isFavorite(product.slug);
  const off = product.compareAtPrice ? Math.round((1 - product.price / product.compareAtPrice) * 100) : 0;
  return (
    <article className="group relative flex flex-col">
      <Link to="/produto/$slug" params={{ slug: product.slug }} className="relative block overflow-hidden rounded-2xl bg-secondary">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {product.isNew ? <span className="rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-semibold text-wine">Novo</span> : null}
          {off > 0 ? <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground">-{off}%</span> : null}
        </div>
      </Link>
      <button
        type="button"
        aria-label={fav ? "Remover dos favoritos" : "Adicionar aos favoritos"}
        aria-pressed={fav}
        onClick={() => {
          toggleFavorite(product.slug);
          toast(fav ? "Removido dos favoritos" : "Salvo nos favoritos");
        }}
        className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-wine shadow-sm transition hover:scale-105"
      >
        <Heart className={cn("h-4 w-4", fav && "fill-primary text-primary")} />
      </button>
      <div className="mt-3 flex flex-1 flex-col gap-1 px-0.5">
        <div className="flex gap-1">
          {product.colors.map((c) => (
            <span key={c.name} title={c.name} className="h-3 w-3 rounded-full border border-border" style={{ backgroundColor: c.swatch }} />
          ))}
        </div>
        <Link to="/produto/$slug" params={{ slug: product.slug }} className="font-display text-lg font-semibold leading-tight hover:text-primary">
          {product.name}
        </Link>
        <p className="line-clamp-1 text-xs text-muted-foreground">{product.tagline}</p>
        <div className="mt-auto pt-1">
          {product.compareAtPrice ? <span className="mr-2 text-xs text-muted-foreground line-through">{formatBRL(product.compareAtPrice)}</span> : null}
          <span className="font-semibold text-wine">{formatBRL(product.price)}</span>
          <p className="text-[11px] text-muted-foreground">{installmentText(product.price, STORE.installmentsMax)}</p>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}
