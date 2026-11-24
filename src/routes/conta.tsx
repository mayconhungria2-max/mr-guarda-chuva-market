import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Package, ShoppingBag } from "lucide-react";
import { whatsappLink } from "@/lib/store-config";
import { PageHeader } from "@/components/site/PageHeader";
import { pageMeta } from "@/components/site/headMeta";

export const Route = createFileRoute("/conta")({
  head: () => ({ meta: pageMeta("Minha conta", "Acompanhe pedidos, favoritos e sua sacola.", { noindex: true }) }),
  component: AccountPage,
});

function AccountPage() {
  const cards = [
    { to: "/rastrear-pedido" as const, icon: Package, title: "Meus pedidos", text: "Acompanhe a entrega do seu pedido." },
    { to: "/favoritos" as const, icon: Heart, title: "Favoritos", text: "Modelos que você salvou." },
    { to: "/carrinho" as const, icon: ShoppingBag, title: "Sacola", text: "Itens prontos para comprar." },
  ];
  return (
    <>
      <PageHeader title="Minha conta" subtitle="O cadastro com login chega em breve. Enquanto isso, seus favoritos e sua sacola ficam salvos neste aparelho." />
      <div className="mx-auto grid max-w-4xl gap-4 px-4 sm:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.to} to={c.to} className="rounded-2xl border border-border bg-card p-5 transition hover:border-primary">
            <c.icon className="h-6 w-6 text-primary" />
            <p className="mt-3 font-display text-xl font-semibold">{c.title}</p>
            <p className="text-sm text-muted-foreground">{c.text}</p>
          </Link>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-4xl px-4 text-sm text-muted-foreground">
        Precisa alterar um pedido? <a href={whatsappLink("Olá! Preciso de ajuda com meu pedido.")} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">Fale com a gente no WhatsApp</a>.
      </p>
    </>
  );
}
