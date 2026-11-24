import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { whatsappLink } from "@/lib/store-config";
import { PageHeader } from "@/components/site/PageHeader";
import { pageMeta } from "@/components/site/headMeta";

export const Route = createFileRoute("/rastrear-pedido")({
  head: () => ({ meta: pageMeta("Acompanhar pedido", "Consulte a situação da entrega do seu pedido Mr Guarda Chuva.") }),
  component: TrackPage,
});

function TrackPage() {
  const [code, setCode] = useState("");
  return (
    <>
      <PageHeader title="Acompanhar pedido" subtitle="Informe o número do pedido ou o código de rastreio que enviamos para você." />
      <form
        className="mx-auto flex max-w-xl flex-col gap-3 px-4 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          window.open(whatsappLink(`Olá! Quero saber como está meu pedido: ${code.trim()}`), "_blank", "noopener,noreferrer");
        }}
      >
        <label htmlFor="track" className="sr-only">Número do pedido</label>
        <input id="track" required value={code} onChange={(e) => setCode(e.target.value)} placeholder="Número do pedido ou rastreio" className="h-12 flex-1 rounded-full border border-input bg-card px-5 outline-none focus:border-primary" />
        <button type="submit" className="h-12 rounded-full bg-primary px-6 font-semibold text-primary-foreground">Consultar</button>
      </form>
      <p className="mx-auto mt-4 max-w-xl px-4 text-sm text-muted-foreground">Por enquanto a consulta é feita pela nossa equipe no WhatsApp, com resposta no horário comercial.</p>
    </>
  );
}
