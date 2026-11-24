import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CreditCard, ShieldCheck, Truck, Wind } from "lucide-react";
import { CATEGORIES, IMAGES, PRODUCTS, filterProducts } from "@/lib/catalog";
import { STORE } from "@/lib/store-config";
import { formatBRL } from "@/lib/format";
import { ProductGrid } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/button";
import { CustomerReviews } from "@/components/site/CustomerReviews";
import { InstagramTrust } from "@/components/site/InstagramTrust";

const featuredCollections = ["invertidos", "resistentes-ao-vento", "protecao-uv", "premium"]
  .flatMap((slug) => {
    const category = CATEGORIES.find((item) => item.slug === slug);
    return category?.image ? [category] : [];
  });

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mr Guarda Chuva — Chuva lá fora. Você protegido por inteiro." },
      { name: "description", content: "Guarda-chuvas com cortina de proteção total, transparentes, compactos, automáticos, infantis e premium. Parcele no cartão ou pague no Pix." },
      { property: "og:title", content: "Mr Guarda Chuva — Chuva lá fora. Você protegido por inteiro." },
      { property: "og:description", content: "Guarda-chuvas com cortina, transparentes, compactos, infantis e premium para todos os estilos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const cortina = PRODUCTS.filter((p) => p.categories.includes("com-cortina")).slice(0, 4);
  const best = filterProducts(PRODUCTS, { ordem: "mais-vendidos" }).slice(0, 8);
  const novidades = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
  return (
    <>
      <section aria-labelledby="collection-title" className="overflow-hidden border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-3 pb-6 pt-5 sm:px-6 sm:pb-8 sm:pt-8">
          <div className="mb-5 text-center sm:mb-7">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-normal text-primary sm:text-xs">Chuva, sol ou vento. Vá com estilo.</p>
            <h1 id="collection-title" className="font-display text-4xl font-semibold leading-none tracking-normal text-wine sm:text-6xl">Mr Guarda Chuva</h1>
            <p className="mx-auto mt-2 max-w-xl text-xs text-muted-foreground sm:text-base">Proteção que surpreende. Um modelo para cada momento.</p>
          </div>
          <ul className="grid grid-cols-4 gap-2 sm:gap-4">
            {featuredCollections.map((category) => (
              <li key={category.slug} className="min-w-0">
                <Link to="/categoria/$slug" params={{ slug: category.slug }} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <div className="overflow-hidden rounded-md bg-card">
                    <img src={category.image} alt={category.name} fetchPriority="high" className="aspect-[4/5] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
                  </div>
                  <span className="mt-2 flex min-h-9 items-start justify-between gap-1 text-[10px] font-semibold leading-snug text-foreground transition-colors group-hover:text-primary sm:min-h-7 sm:text-sm lg:text-base">
                    <span>{category.name}</span>
                    <ArrowRight aria-hidden="true" className="mt-0.5 hidden h-4 w-4 shrink-0 sm:block" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:mt-5">
            <Button asChild size="lg" className="rounded-full px-6 font-semibold">
              <Link to="/categorias">Encontrar meu guarda-chuva <ArrowRight /></Link>
            </Button>
            <Button asChild variant="link" className="hidden h-8 text-sm sm:inline-flex">
              <Link to="/recomendar">Me ajude a escolher</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 text-sm md:grid-cols-4">
          <li className="flex items-center gap-3"><Truck className="h-5 w-5 shrink-0 text-primary" /> Frete grátis acima de {formatBRL(STORE.freeShippingFrom)}</li>
          <li className="flex items-center gap-3"><CreditCard className="h-5 w-5 shrink-0 text-primary" /> Até {STORE.installmentsMax}x sem juros</li>
          <li className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-primary" /> {STORE.pixDiscountPercent}% de desconto no Pix</li>
          <li className="flex items-center gap-3"><Wind className="h-5 w-5 shrink-0 text-primary" /> Modelos resistentes ao vento</li>
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-3xl font-semibold text-wine md:text-4xl">Categorias</h2>
          <Link to="/categorias" className="text-sm font-medium text-primary hover:underline">Ver todas</Link>
        </div>
        <ul className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 scrollbar-none">
          {CATEGORIES.filter((c) => c.image).map((c) => (
            <li key={c.slug} className="w-28 shrink-0 snap-start sm:w-32">
              <Link to="/categoria/$slug" params={{ slug: c.slug }} className="group block text-center">
                <span className="block overflow-hidden rounded-full border-2 border-transparent bg-secondary transition group-hover:border-primary">
                  <img src={c.image} alt="" loading="lazy" className="aspect-square w-full object-cover" />
                </span>
                <span className="mt-2 block text-sm font-medium">{c.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Proteção 360°</p>
            <h2 className="text-3xl font-semibold text-wine md:text-4xl">Coleção com cortina</h2>
          </div>
          <Link to="/categoria/$slug" params={{ slug: "com-cortina" }} className="shrink-0 text-sm font-medium text-primary hover:underline">Ver coleção</Link>
        </div>
        <ProductGrid products={cortina} />
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4">
        <div className="grid overflow-hidden rounded-[2rem] bg-wine text-wine-foreground md:grid-cols-2">
          <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Para os pequenos</p>
            <h2 className="text-4xl font-semibold">Mãos livres para brincar na chuva</h2>
            <p className="text-wine-foreground/80">Modelos infantis leves, coloridos e com ponteiras arredondadas.</p>
            <Link to="/categoria/$slug" params={{ slug: "infantis" }} className="mt-2 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-gold px-6 font-semibold text-gold-foreground">
              Ver infantis <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <img src={IMAGES.kids} alt="Criança usando guarda-chuva infantil com cortina rosa" loading="lazy" className="h-72 w-full object-cover md:h-full" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-16">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-3xl font-semibold text-wine md:text-4xl">Mais vendidos</h2>
          <Link to="/busca" search={{ ordem: "mais-vendidos" }} className="text-sm font-medium text-primary hover:underline">Ver mais</Link>
        </div>
        <ProductGrid products={best} />
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-16">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-3xl font-semibold text-wine md:text-4xl">Novidades</h2>
          <Link to="/busca" search={{ ordem: "novidades" }} className="text-sm font-medium text-primary hover:underline">Ver mais</Link>
        </div>
        <ProductGrid products={novidades} />
      </section>

      <CustomerReviews />

      <InstagramTrust />

      <section className="mx-auto max-w-7xl px-4 pt-16">
        <div className="rounded-[2rem] border border-border bg-secondary/60 p-8 text-center md:p-12">
          <h2 className="text-3xl font-semibold text-wine md:text-4xl">Não sabe qual tamanho escolher?</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Veja as medidas de cada modelo e como medir antes de comprar. Se ficar em dúvida, chame a gente no WhatsApp.</p>
          <Link to="/guia-de-tamanhos" className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground">Abrir guia de tamanhos</Link>
        </div>
      </section>
    </>
  );
}
