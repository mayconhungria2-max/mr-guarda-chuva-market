import { createFileRoute, Link } from "@tanstack/react-router";
import { Barcode, CreditCard, LoaderCircle, QrCode } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { formatBRL } from "@/lib/format";
import { useShop } from "@/lib/shop-store";
import { whatsappLink } from "@/lib/store-config";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/site/PageHeader";
import { CouponForm, TotalsBlock, useTotals } from "@/components/site/OrderSummary";
import { useCepAddress } from "@/hooks/use-cep-address";
import { deliveryAddressLine } from "@/lib/delivery-address";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Finalizar compra — Mr Guarda Chuva" },
      { name: "description", content: "Informe seus dados de entrega e escolha Pix, cartão ou boleto." },
      { property: "og:title", content: "Finalizar compra — Mr Guarda Chuva" },
      { property: "og:description", content: "Checkout da Mr Guarda Chuva." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

const PAYMENTS = [
  { id: "pix", label: "Pix", icon: QrCode, note: "Desconto aplicado no Pix" },
  { id: "cartao", label: "Cartão de crédito", icon: CreditCard, note: "Parcelado sem juros" },
  { id: "boleto", label: "Boleto", icon: Barcode, note: "Vence em 3 dias úteis" },
] as const;

function Field({ label, name, className, ...rest }: { label: string; name: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={cn("block text-sm", className)}>
      <span className="mb-1 block font-medium">{label}</span>
      <input name={name} className="h-11 w-full rounded-xl border border-input bg-card px-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" {...rest} />
    </label>
  );
}

function CheckoutPage() {
  const { resolved, coupon, clear, setCoupon } = useShop();
  const totals = useTotals();
  const [payment, setPayment] = useState<(typeof PAYMENTS)[number]["id"]>("pix");
  const [sent, setSent] = useState(false);
  const { cep, address, status, changeCep, changeAddress } = useCepAddress();

  if (!resolved.length && !sent) {
    return (
      <>
        <PageHeader title="Finalizar compra" />
        <div className="mx-auto max-w-md px-4 text-center">
          <p className="text-muted-foreground">Sua sacola está vazia.</p>
          <Link to="/categorias" className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground">Escolher produtos</Link>
        </div>
      </>
    );
  }

  if (sent) {
    return (
      <>
        <PageHeader title="Pedido enviado!" crumb="Finalizar compra" />
        <div className="mx-auto max-w-xl px-4">
          <p className="text-muted-foreground">Abrimos o WhatsApp com o resumo do seu pedido. Assim que você enviar a mensagem, nossa equipe confirma o frete e manda o pagamento pela forma escolhida.</p>
          <Link to="/" className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground">Voltar à loja</Link>
        </div>
      </>
    );
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    const d = Object.fromEntries(Array.from(new FormData(e.currentTarget), ([key, value]) => [key, String(value).trim()])) as Record<string, string>;
    const cep = (d["cep"] ?? "").replace(/\D/g, "");
    if (cep.length !== 8) {
      toast.error("Confira o CEP (8 números)");
      return;
    }
    if (["nome", "telefone", "email", "endereco", "numero", "bairro", "cidade", "uf"].some((field) => !d[field])) {
      toast.error("Preencha os campos obrigatórios.");
      return;
    }
    const lines = resolved.map((i) => `• ${i.quantity}x ${i.product.name} — ${i.color}, ${i.size} — ${formatBRL(i.unitPrice * i.quantity)}`);
    const pay = PAYMENTS.find((p) => p.id === payment)?.label ?? payment;
    const msg = [
      "Olá! Quero finalizar meu pedido na Mr Guarda Chuva:",
      "",
      ...lines,
      "",
      `Subtotal: ${formatBRL(totals.subtotal)}`,
      coupon ? `Cupom ${coupon}: -${formatBRL(totals.discount)}` : null,
      `Total: ${formatBRL(totals.total)} ${totals.freeShipping ? "(frete grátis)" : "+ frete"}`,
      `Pagamento: ${pay}`,
      "",
      `Nome: ${d["nome"]}`,
      `Telefone: ${d["telefone"]}`,
      `E-mail: ${d["email"]}`,
      deliveryAddressLine(d),
    ]
      .filter((l) => l !== null)
      .join("\n");
    // A popup can be blocked; same-tab navigation still delivers the same order.
    const popup = window.open("about:blank", "_blank");
    if (!popup) {
      window.location.assign(whatsappLink(msg));
      return;
    }
    popup.opener = null;
    popup.location.replace(whatsappLink(msg));
    clear();
    setCoupon(null);
    setSent(true);
  }

  return (
    <>
      <PageHeader title="Finalizar compra" />
      <form onSubmit={submit} className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-[1fr_400px]">
        <div className="space-y-8">
          <section className="rounded-2xl border border-border bg-card p-5">
            <h2 className="mb-4 text-2xl font-semibold">Seus dados</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nome completo" name="nome" required autoComplete="name" className="sm:col-span-2" />
              <Field label="WhatsApp / telefone" name="telefone" required type="tel" autoComplete="tel" inputMode="tel" />
              <Field label="E-mail" name="email" required type="email" autoComplete="email" />
            </div>
          </section>
          <section className="rounded-2xl border border-border bg-card p-5">
            <h2 className="mb-4 text-2xl font-semibold">Entrega</h2>
            <div className="grid gap-4 sm:grid-cols-6">
              <div className="relative sm:col-span-2">
                <Field label="CEP" name="cep" required inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" maxLength={9} pattern="[0-9]{5}-[0-9]{3}" value={cep} onChange={(e) => changeCep(e.target.value)} aria-describedby={status === "not-found" || status === "error" ? "cep-message" : undefined} aria-busy={status === "loading"} />
                {status === "loading" && <span role="status" className="pointer-events-none absolute bottom-3 right-3 text-muted-foreground"><LoaderCircle aria-hidden="true" className="h-5 w-5 motion-safe:animate-spin" /><span className="sr-only">Consultando CEP</span></span>}
              </div>
              <Field label="Endereço" name="endereco" required autoComplete="address-line1" value={address.endereco} onChange={(e) => changeAddress("endereco", e.target.value)} className="sm:col-span-4" />
              <Field label="Número" name="numero" required className="sm:col-span-2" />
              <Field label="Complemento" name="complemento" autoComplete="address-line2" className="sm:col-span-4" />
              <Field label="Bairro" name="bairro" required value={address.bairro} onChange={(e) => changeAddress("bairro", e.target.value)} className="sm:col-span-2" />
              <Field label="Cidade" name="cidade" required autoComplete="address-level2" value={address.cidade} onChange={(e) => changeAddress("cidade", e.target.value)} className="sm:col-span-3" />
              <Field label="UF" name="uf" required maxLength={2} pattern="[A-Za-z]{2}" autoComplete="address-level1" value={address.uf} onChange={(e) => changeAddress("uf", e.target.value.toUpperCase())} className="sm:col-span-1" />
            </div>
            {(status === "not-found" || status === "error") && <p id="cep-message" role="status" className="mt-3 text-xs text-muted-foreground">{status === "not-found" ? "CEP não encontrado. Verifique e tente novamente." : "Não foi possível consultar o CEP. Preencha o endereço manualmente."}</p>}
          </section>
          <section className="rounded-2xl border border-border bg-card p-5">
            <h2 className="mb-4 text-2xl font-semibold">Pagamento</h2>
            <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Forma de pagamento">
              {PAYMENTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={payment === p.id}
                  onClick={() => setPayment(p.id)}
                  className={cn("flex flex-col items-start gap-1 rounded-xl border-2 p-4 text-left transition", payment === p.id ? "border-primary bg-primary/5" : "border-border")}
                >
                  <p.icon className="h-5 w-5 text-primary" />
                  <span className="font-semibold">{p.label}</span>
                  <span className="text-xs text-muted-foreground">{p.note}</span>
                </button>
              ))}
            </div>
            <p className="mt-4 rounded-xl bg-secondary px-4 py-3 text-sm">
              Ao confirmar, enviamos seu pedido pelo WhatsApp. Nossa equipe confirma o frete e envia o {payment === "pix" ? "código Pix" : payment === "cartao" ? "link de pagamento do cartão" : "boleto"} na conversa.
            </p>
          </section>
        </div>
        <aside className="h-fit space-y-4 rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-36">
          <h2 className="text-2xl font-semibold">Seu pedido</h2>
          <ul className="space-y-3">
            {resolved.map((i) => (
              <li key={i.key} className="flex gap-3 text-sm">
                <img src={i.image} alt="" className="h-16 w-14 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="font-medium leading-tight">{i.product.name}</p>
                  <p className="text-xs text-muted-foreground">{i.color} · {i.size} · {i.quantity}x</p>
                </div>
                <span>{formatBRL(i.unitPrice * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <CouponForm embedded />
          <TotalsBlock />
          <button type="submit" className="h-12 w-full rounded-full bg-primary font-semibold text-primary-foreground shadow-soft">Confirmar pedido</button>
        </aside>
      </form>
    </>
  );
}
