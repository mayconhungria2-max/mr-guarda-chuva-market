import { useState } from "react";
import { toast } from "sonner";
import { couponDiscount, findCoupon, hasFreeShipping, subtotalOf } from "@/lib/cart-math";
import { formatBRL } from "@/lib/format";
import { STORE } from "@/lib/store-config";
import { useShop } from "@/lib/shop-store";
import { useLocale } from "./LocaleProvider";

function ChargedInBRL() {
  const { prefs } = useLocale();
  if (prefs.currency === "BRL") return null;
  return <p className="text-xs text-muted-foreground">Valores convertidos são aproximados. O pagamento é cobrado em reais (BRL).</p>;
}

export function useTotals() {
  const { resolved, coupon } = useShop();
  const subtotal = subtotalOf(resolved);
  const discount = couponDiscount(subtotal, coupon);
  const afterDiscount = Math.round((subtotal - discount) * 100) / 100;
  return { subtotal, discount, total: afterDiscount, freeShipping: hasFreeShipping(afterDiscount) };
}

export function CouponForm({ embedded = false }: { embedded?: boolean }) {
  const { coupon, setCoupon } = useShop();
  const [code, setCode] = useState("");
  if (coupon) {
    return (
      <div className="flex items-center justify-between rounded-xl bg-secondary px-3 py-2 text-sm">
        <span>Cupom <strong>{coupon}</strong> aplicado</span>
        <button type="button" className="text-primary hover:underline" onClick={() => setCoupon(null)}>Remover</button>
      </div>
    );
  }
  function applyCoupon() {
        const c = findCoupon(code);
        if (!c) {
          toast.error("Cupom inválido");
          return;
        }
        setCoupon(c.code);
        setCode("");
        toast.success(`Cupom aplicado: ${c.label}`);
  }
  const content = <>
      <label htmlFor="coupon" className="sr-only">Cupom de desconto</label>
      <input id="coupon" value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => {
        if (embedded && e.key === "Enter") { e.preventDefault(); applyCoupon(); }
      }} placeholder="Cupom de desconto" className="h-10 min-w-0 flex-1 rounded-full border border-input bg-card px-4 text-sm uppercase outline-none focus:border-primary" />
      <button type={embedded ? "button" : "submit"} onClick={embedded ? applyCoupon : undefined} className="h-10 rounded-full border border-primary px-4 text-sm font-semibold text-primary">Aplicar</button>
    </>;
  return embedded ? <div className="flex gap-2">{content}</div> : <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); applyCoupon(); }}>{content}</form>;
}

export function TotalsBlock() {
  const { subtotal, discount, total, freeShipping } = useTotals();
  const missing = STORE.freeShippingFrom - total;
  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatBRL(subtotal)}</dd></div>
      {discount > 0 ? <div className="flex justify-between text-success"><dt>Desconto do cupom</dt><dd>-{formatBRL(discount)}</dd></div> : null}
      <div className="flex justify-between">
        <dt className="text-muted-foreground">Frete</dt>
        <dd>{freeShipping ? <span className="font-medium text-success">Grátis</span> : "Calculado pelo CEP"}</dd>
      </div>
      {!freeShipping && missing > 0 ? (
        <p className="rounded-lg bg-secondary px-3 py-2 text-xs">Faltam {formatBRL(missing)} para ganhar frete grátis.</p>
      ) : null}
      <div className="flex justify-between border-t border-border pt-3 text-base font-semibold"><dt>Total</dt><dd className="text-wine">{formatBRL(total)}</dd></div>
      <p className="text-xs text-muted-foreground">ou {formatBRL(total * (1 - STORE.pixDiscountPercent / 100))} no Pix</p>
      <ChargedInBRL />
    </dl>
  );
}
