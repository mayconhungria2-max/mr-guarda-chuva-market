import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { STORE } from "@/lib/store-config";
import { formatBRL } from "@/lib/format";
import { PageHeader } from "@/components/site/PageHeader";
import { pageMeta } from "@/components/site/headMeta";

const POLICIES: Record<string, { title: string; paragraphs: string[] }> = {
  "trocas-e-devolucoes": {
    title: "Trocas e devoluções",
    paragraphs: [
      "Você pode pedir troca ou devolução em até 7 dias corridos após receber o pedido, conforme o Código de Defesa do Consumidor.",
      "O produto deve estar sem sinais de uso, com etiquetas e na embalagem original.",
      "Para iniciar, fale com a gente pelo WhatsApp informando o número do pedido. Produtos com defeito são trocados sem custo para você.",
    ],
  },
  envio: {
    title: "Política de envio",
    paragraphs: [
      "Enviamos para todo o Brasil. O prazo e o valor do frete dependem do seu CEP e são informados antes do pagamento.",
      `Compras acima de ${formatBRL(STORE.freeShippingFrom)} têm frete grátis.`,
      "Assim que o pedido for despachado, você recebe o código de rastreio.",
    ],
  },
  privacidade: {
    title: "Política de privacidade",
    paragraphs: [
      "Usamos seus dados (nome, contato e endereço) apenas para processar e entregar seus pedidos e para atendimento.",
      "Não vendemos nem compartilhamos seus dados com terceiros, exceto transportadoras e meios de pagamento necessários para concluir a compra.",
      "Você pode pedir a correção ou exclusão dos seus dados a qualquer momento pelo WhatsApp.",
    ],
  },
  termos: {
    title: "Termos de uso",
    paragraphs: [
      "Ao comprar na Mr Guarda Chuva você concorda com as políticas de envio, trocas e privacidade desta loja.",
      "Preços e estoque podem mudar sem aviso prévio. Em caso de divergência, entraremos em contato antes de concluir o pedido.",
    ],
  },
};

export const Route = createFileRoute("/politicas/$slug")({
  loader: ({ params }) => {
    const policy = POLICIES[params.slug];
    if (!policy) throw notFound();
    return { policy };
  },
  head: ({ loaderData }) => ({
    meta: pageMeta(loaderData?.policy.title ?? "Políticas", loaderData?.policy.paragraphs[0] ?? "Políticas da loja Mr Guarda Chuva."),
  }),
  component: PolicyPage,
});

function PolicyPage() {
  const { policy } = Route.useLoaderData();
  return (
    <>
      <PageHeader title={policy.title} />
      <article className="mx-auto max-w-3xl space-y-4 px-4 text-muted-foreground">
        {policy.paragraphs.map((p) => <p key={p}>{p}</p>)}
        <nav className="flex flex-wrap gap-4 border-t border-border pt-6 text-sm">
          {Object.entries(POLICIES).map(([slug, p]) => (
            <Link key={slug} to="/politicas/$slug" params={{ slug }} className="text-primary hover:underline">{p.title}</Link>
          ))}
        </nav>
      </article>
    </>
  );
}
