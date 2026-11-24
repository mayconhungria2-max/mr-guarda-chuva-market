import { createFileRoute } from "@tanstack/react-router";
import { STORE } from "@/lib/store-config";
import { formatBRL } from "@/lib/format";
import { PageHeader } from "@/components/site/PageHeader";
import { pageMeta } from "@/components/site/headMeta";

const QUESTIONS = [
  ["Como funciona o guarda-chuva com cortina?", "Ele tem uma cobertura de guarda-chuva com uma cortina transparente presa na borda, que desce até perto dos pés. Você entra pelo zíper frontal e fica protegido da chuva e do vento por todos os lados."],
  ["Consigo enxergar o caminho por dentro da cortina?", "Sim. A cortina é transparente justamente para você ver o caminho com segurança."],
  ["Como escolho o tamanho?", "Na página de cada produto há a aba Medidas e o Guia de tamanhos. Quando o fornecedor ainda não confirmou alguma medida, mostramos “Medidas em atualização” — nesse caso, chame a gente no WhatsApp."],
  ["Quais formas de pagamento vocês aceitam?", `Pix (com ${STORE.pixDiscountPercent}% de desconto), cartão de crédito em até ${STORE.installmentsMax}x sem juros e boleto.`],
  ["Tem frete grátis?", `Sim, em compras acima de ${formatBRL(STORE.freeShippingFrom)}. Abaixo disso o frete é calculado pelo seu CEP.`],
  ["Posso trocar ou devolver?", "Sim. Você tem 7 dias após receber o pedido para solicitar troca ou devolução."],
  ["Como acompanho meu pedido?", "Use a página Acompanhar pedido ou chame a gente no WhatsApp com o número do pedido."],
] as const;

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: pageMeta("Perguntas frequentes", "Tire dúvidas sobre guarda-chuvas com cortina, tamanhos, pagamento, frete e trocas."),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: QUESTIONS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHeader title="Perguntas frequentes" crumb="FAQ" />
      <div className="mx-auto max-w-3xl space-y-3 px-4">
        {QUESTIONS.map(([q, a]) => (
          <details key={q} className="group rounded-2xl border border-border bg-card p-5 open:border-primary">
            <summary className="cursor-pointer list-none font-semibold marker:hidden">
              <span className="flex items-center justify-between gap-4">{q}<span className="text-primary transition group-open:rotate-45">+</span></span>
            </summary>
            <p className="mt-3 text-sm text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
