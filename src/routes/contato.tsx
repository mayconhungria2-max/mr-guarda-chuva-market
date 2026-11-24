import { createFileRoute } from "@tanstack/react-router";
import { Instagram, MessageCircle } from "lucide-react";
import { STORE, whatsappLink } from "@/lib/store-config";
import { PageHeader } from "@/components/site/PageHeader";
import { pageMeta } from "@/components/site/headMeta";

export const Route = createFileRoute("/contato")({
  head: () => ({ meta: pageMeta("Contato", `Fale com a Mr Guarda Chuva pelo WhatsApp ${STORE.whatsappDisplay}.`) }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader title="Contato" subtitle="Tire dúvidas sobre modelos, tamanhos, pedidos e trocas." />
      <div className="mx-auto grid max-w-4xl gap-4 px-4 sm:grid-cols-2">
        <a href={whatsappLink("Olá! Vim pelo site da Mr Guarda Chuva.")} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-border bg-card p-6 transition hover:border-primary">
          <MessageCircle className="h-7 w-7 text-whatsapp" />
          <p className="mt-3 font-display text-2xl font-semibold">WhatsApp</p>
          <p className="text-muted-foreground">{STORE.whatsappDisplay}</p>
        </a>
        <a href={STORE.social.instagram} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-border bg-card p-6 transition hover:border-primary">
          <Instagram className="h-7 w-7 text-primary" />
          <p className="mt-3 font-display text-2xl font-semibold">Instagram</p>
          <p className="text-muted-foreground">{STORE.instagramHandle} · {STORE.instagramFollowers} seguidores</p>
        </a>
      </div>
    </>
  );
}
