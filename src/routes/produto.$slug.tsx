import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { ChevronRight, Heart, Minus, Plus, Ruler, ShieldCheck, Truck, X } from "lucide-react";
import { useMemo, useState, type MouseEvent } from "react";
import { toast } from "sonner";
import { getProduct, relatedProducts, sizePrice, getCategory, FEATURE_LABELS } from "@/lib/catalog";
import { formatBRL, installmentText } from "@/lib/format";
import { pixDiscount } from "@/lib/cart-math";
import { STORE, whatsappLink } from "@/lib/store-config";
import { useShop } from "@/lib/shop-store";
import { cn } from "@/lib/utils";
import { ProductGrid } from "@/components/site/ProductCard";
import { MeasurementsTable } from "@/components/site/SizeGuide";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/produto/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) return { meta: [{ title: "Produto — Mr Guarda Chuva" }] };
    const desc = `${p.tagline}. ${formatBRL(p.price)} ou ${installmentText(p.price, STORE.installmentsMax)}.`;
    return {
      meta: [
        { title: `${p.name} — Mr Guarda Chuva` },
        { name: "description", content: desc },
        { property: "og:title", content: `${p.name} — Mr Guarda Chuva` },
        { property: "og:description", content: desc },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            description: p.description,
            brand: { "@type": "Brand", name: "Mr Guarda Chuva" },
            sku: p.colors[0]?.sku,
            offers: {
              "@type": "Offer",
              priceCurrency: "BRL",
              price: p.price.toFixed(2),
              availability: p.colors.some((c) => c.stock > 0) ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            },
          }),
        },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const navigate = useNavigate();
  const { addItem, isFavorite, toggleFavorite } = useShop();
  const firstInStock = product.colors.find((c) => c.stock > 0) ?? product.colors[0]!;
  const [colorName, setColorName] = useState(firstInStock.name);
  const [sizeLabel, setSizeLabel] = useState(product.sizes[0]?.label ?? "Único");
  const [qty, setQty] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [lightbox, setLightbox] = useState(false);
  const [tab, setTab] = useState<"descricao" | "medidas" | "envio">("descricao");

  const color = product.colors.find((c) => c.name === colorName) ?? firstInStock;
  const size = product.sizes.find((s) => s.label === sizeLabel);
  const price = sizePrice(product, size);
  const stock = size?.stock ?? color.stock;
  const gallery = useMemo(() => {
    const imgs = [...product.images];
    if (color.image && !imgs.includes(color.image)) imgs.unshift(color.image);
    return imgs;
  }, [product, color]);
  const currentImage = gallery[Math.min(imageIndex, gallery.length - 1)] ?? product.images[0];
  const showsColorPhoto = !!color.image;
  const fav = isFavorite(product.slug);
  const related = relatedProducts(product);
  const mainCategory = getCategory(product.categories[0] ?? "");

  function selectColor(name: string) {
    setColorName(name);
    const c = product.colors.find((x) => x.name === name);
    if (c?.image) setImageIndex(Math.max(0, gallery.indexOf(c.image)));
    setQty(1);
  }

  function add(goToCheckout: boolean) {
    if (stock <= 0) return;
    if (goToCheckout && product.checkoutUrl) {
      window.location.assign(product.checkoutUrl);
      return;
    }
    addItem({ slug: product.slug, color: color.name, size: sizeLabel, quantity: qty });
    if (goToCheckout) navigate({ to: "/checkout" });
    else
      toast.success("Adicionado à sacola", {
        description: `${product.name} · ${color.name} · ${sizeLabel}`,
        action: { label: "Ver sacola", onClick: () => navigate({ to: "/carrinho" }) },
      });
  }

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-4 md:pt-8">
      <nav aria-label="Você está em" className="mb-4 flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-primary">Início</Link>
        <ChevronRight className="h-3 w-3" />
        {mainCategory ? (
          <>
            <Link to="/categoria/$slug" params={{ slug: mainCategory.slug }} className="hover:text-primary">{mainCategory.short}</Link>
            <ChevronRight className="h-3 w-3" />
          </>
        ) : null}
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2 lg:gap-14">
        <div className="md:sticky md:top-36 md:self-start">
          <div
            className="relative cursor-zoom-in overflow-hidden rounded-[1.75rem] bg-secondary"
            onMouseMove={onMove}
            onMouseLeave={() => setZoom(null)}
            onClick={() => setLightbox(true)}
          >
            <img
              src={currentImage}
              alt={`${product.name} — ${color.name}`}
              className="aspect-[4/5] w-full object-cover transition-transform duration-200"
              style={zoom ? { transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
            />
            {!showsColorPhoto ? (
              <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs">Foto da cor {color.name} em breve</span>
            ) : null}
          </div>
          {gallery.length > 1 ? (
            <div className="mt-3 flex gap-3">
              {gallery.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setImageIndex(i)}
                  aria-label={`Ver foto ${i + 1}`}
                  className={cn("h-20 w-16 overflow-hidden rounded-xl border-2", i === imageIndex ? "border-primary" : "border-transparent")}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div>
          <div className="flex flex-wrap gap-2">
            {product.features.map((f) => (
              <span key={f} className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">{FEATURE_LABELS[f]}</span>
            ))}
          </div>
          <h1 className="mt-3 text-4xl font-semibold leading-tight text-wine md:text-5xl">{product.name}</h1>
          <p className="mt-2 text-muted-foreground">{product.tagline}</p>

          <div className="mt-5">
            {product.compareAtPrice ? <p className="text-sm text-muted-foreground line-through">{formatBRL(product.compareAtPrice + (size?.priceDelta ?? 0))}</p> : null}
            <p className="text-3xl font-semibold text-wine">{formatBRL(price)}</p>
            <p className="text-sm text-muted-foreground">{installmentText(price, STORE.installmentsMax)}</p>
            <p className="mt-1 text-sm font-medium text-success">{formatBRL(price - pixDiscount(price))} no Pix ({STORE.pixDiscountPercent}% off)</p>
          </div>

          <div className="mt-6">
            <p className="mb-2 text-sm"><span className="font-semibold">Cor:</span> {color.name}</p>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Cor">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  role="radio"
                  aria-checked={c.name === color.name}
                  aria-label={`${c.name}${c.stock <= 0 ? " (esgotado)" : ""}`}
                  title={c.name}
                  onClick={() => selectColor(c.name)}
                  className={cn(
                    "relative h-10 w-10 rounded-full border-2 p-0.5 transition",
                    c.name === color.name ? "border-primary" : "border-border",
                    c.stock <= 0 && "opacity-50",
                  )}
                >
                  <span className="block h-full w-full rounded-full" style={{ backgroundColor: c.swatch }} />
                  {c.stock <= 0 ? <span className="absolute left-1/2 top-1/2 h-0.5 w-10 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-foreground/60" /> : null}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm"><span className="font-semibold">Tamanho:</span> {sizeLabel}</p>
              <button type="button" onClick={() => setTab("medidas")} className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                <Ruler className="h-4 w-4" /> Guia de tamanhos
              </button>
            </div>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Tamanho">
              {product.sizes.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  role="radio"
                  aria-checked={s.label === sizeLabel}
                  onClick={() => setSizeLabel(s.label)}
                  className={cn(
                    "min-w-14 rounded-full border px-4 py-2 text-sm font-medium transition",
                    s.label === sizeLabel ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary",
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-5 text-sm">
            {stock <= 0 ? (
              <span className="font-medium text-destructive">Esgotado nesta cor</span>
            ) : stock <= 5 ? (
              <span className="font-medium text-primary">Últimas {stock} unidades</span>
            ) : (
              <span className="text-success">Em estoque</span>
            )}
            {color.sku ? <span className="ml-3 text-xs text-muted-foreground">Código: {color.sku}</span> : null}
          </p>

          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-12 items-center rounded-full border border-border">
              <button type="button" aria-label="Diminuir" className="flex h-12 w-11 items-center justify-center" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus className="h-4 w-4" /></button>
              <span className="w-6 text-center font-semibold" aria-live="polite">{qty}</span>
              <button type="button" aria-label="Aumentar" className="flex h-12 w-11 items-center justify-center" onClick={() => setQty((q) => Math.min(Math.max(1, stock), q + 1))}><Plus className="h-4 w-4" /></button>
            </div>
            <button
              type="button"
              disabled={stock <= 0}
              onClick={() => add(false)}
              className="h-12 flex-1 rounded-full border-2 border-primary font-semibold text-primary transition hover:bg-primary/5 disabled:opacity-50"
            >
              Adicionar à sacola
            </button>
            <button
              type="button"
              onClick={() => {
                toggleFavorite(product.slug);
                toast(fav ? "Removido dos favoritos" : "Salvo nos favoritos");
              }}
              aria-pressed={fav}
              aria-label={fav ? "Remover dos favoritos" : "Adicionar aos favoritos"}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border"
            >
              <Heart className={cn("h-5 w-5", fav && "fill-primary text-primary")} />
            </button>
          </div>
          <Button
            type="button"
            disabled={stock <= 0}
            onClick={() => add(true)}
            className="mt-3 h-12 w-full rounded-full bg-primary font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90 disabled:opacity-50"
          >
            Comprar agora
          </Button>

          <ul className="mt-6 space-y-2 rounded-2xl bg-secondary/60 p-4 text-sm">
            <li className="flex gap-3"><Truck className="h-5 w-5 shrink-0 text-primary" /> Frete grátis em compras acima de {formatBRL(STORE.freeShippingFrom)}. Prazo e valor confirmados no fechamento do pedido.</li>
            <li className="flex gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-primary" /> Pague com Pix, cartão de crédito ou boleto.</li>
          </ul>

          <div className="mt-8">
            <div className="flex gap-6 border-b border-border" role="tablist">
              {([
                ["descricao", "Descrição"],
                ["medidas", "Medidas"],
                ["envio", "Envio e trocas"],
              ] as const).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={tab === k}
                  onClick={() => setTab(k)}
                  className={cn("-mb-px border-b-2 pb-2 text-sm font-medium", tab === k ? "border-primary text-primary" : "border-transparent text-muted-foreground")}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="pt-4" role="tabpanel">
              {tab === "descricao" ? (
                <div className="space-y-3 text-sm leading-relaxed">
                  <p>{product.description}</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {product.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{h}</li>
                    ))}
                  </ul>
                </div>
              ) : tab === "medidas" ? (
                <MeasurementsTable product={product} />
              ) : (
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Enviamos para todo o Brasil. O prazo depende do seu CEP e é informado antes do pagamento.</p>
                  <p>Você tem 7 dias após o recebimento para pedir troca ou devolução.</p>
                  <Link to="/politicas/$slug" params={{ slug: "trocas-e-devolucoes" }} className="font-medium text-primary hover:underline">Ler política de trocas</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="mt-16 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border p-6">
          <h2 className="text-2xl font-semibold text-wine">Avaliações</h2>
          <p className="mt-2 text-sm text-muted-foreground">Este produto ainda não tem avaliações. Comprou? Conte pra gente como foi.</p>
        </div>
        <div className="rounded-2xl border border-border p-6">
          <h2 className="text-2xl font-semibold text-wine">Perguntas</h2>
          <p className="mt-2 text-sm text-muted-foreground">Ficou com alguma dúvida sobre este modelo? Respondemos rapidinho.</p>
          <a
            href={whatsappLink(`Olá! Tenho uma dúvida sobre o ${product.name} (${color.name}).`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-10 items-center rounded-full bg-whatsapp px-5 text-sm font-semibold text-whatsapp-foreground"
          >
            Perguntar no WhatsApp
          </a>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="mb-6 text-3xl font-semibold text-wine">Você também pode gostar</h2>
        <ProductGrid products={related} />
      </section>

      <Dialog open={lightbox} onOpenChange={setLightbox}>
        <DialogContent className="max-w-3xl border-none bg-transparent p-0 shadow-none [&>button]:hidden">
          <DialogTitle className="sr-only">{product.name}</DialogTitle>
          <div className="relative">
            <img src={currentImage} alt={product.name} className="max-h-[85vh] w-full rounded-2xl object-contain" />
            <button type="button" aria-label="Fechar" onClick={() => setLightbox(false)} className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-background">
              <X className="h-5 w-5" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
