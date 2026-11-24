import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatBRL } from "@/lib/format";
import { useShop } from "@/lib/shop-store";
import { PageHeader } from "@/components/site/PageHeader";
import { CouponForm, TotalsBlock } from "@/components/site/OrderSummary";

export const Route = createFileRoute("/carrinho")({
  head: () => ({
    meta: [
      { title: "Sua sacola — Mr Guarda Chuva" },
      { name: "description", content: "Revise os guarda-chuvas da sua sacola, aplique cupom e finalize a compra." },
      { property: "og:title", content: "Sacola — Mr Guarda Chuva" },
      { property: "og:description", content: "Revise sua sacola de compras." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { resolved, updateItem, removeItem } = useShop();
  if (!resolved.length) {
    return (
      <>
        <PageHeader title="Sua sacola" crumb="Sacola" />
        <div className="mx-auto max-w-md px-4 py-10 text-center">
          <ShoppingBag className="mx-auto h-12 w-12 text-primary" />
          <p className="mt-4 font-display text-2xl">Sua sacola está vazia</p>
          <p className="mt-1 text-sm text-muted-foreground">Que tal dar uma olhada na coleção com cortina?</p>
          <Link to="/categoria/$slug" params={{ slug: "com-cortina" }} className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground">Ver produtos</Link>
        </div>
      </>
    );
  }
  return (
    <>
      <PageHeader title="Sua sacola" crumb="Sacola" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-[1fr_380px]">
        <ul className="divide-y divide-border rounded-2xl border border-border bg-card">
          {resolved.map((item) => (
            <li key={item.key} className="flex gap-4 p-4">
              <Link to="/produto/$slug" params={{ slug: item.slug }} className="shrink-0">
                <img src={item.image} alt={item.product.name} className="h-28 w-22 rounded-xl object-cover" />
              </Link>
              <div className="flex flex-1 flex-col gap-2">
                <div className="flex justify-between gap-3">
                  <Link to="/produto/$slug" params={{ slug: item.slug }} className="font-display text-lg font-semibold leading-tight hover:text-primary">{item.product.name}</Link>
                  <button type="button" aria-label={`Remover ${item.product.name}`} onClick={() => removeItem(item.key)} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                </div>
                <div className="flex flex-wrap gap-2 text-sm">
                  <label className="flex items-center gap-1">
                    <span className="text-muted-foreground">Cor</span>
                    <select value={item.color} onChange={(e) => updateItem(item.key, { color: e.target.value })} className="h-8 rounded-full border border-border bg-background px-2">
                      {item.product.colors.map((c) => (
                        <option key={c.name} value={c.name} disabled={c.stock <= 0}>{c.name}{c.stock <= 0 ? " (esgotado)" : ""}</option>
                      ))}
                    </select>
                  </label>
                  {item.product.sizes.length > 1 ? (
                    <label className="flex items-center gap-1">
                      <span className="text-muted-foreground">Tamanho</span>
                      <select value={item.size} onChange={(e) => updateItem(item.key, { size: e.target.value })} className="h-8 rounded-full border border-border bg-background px-2">
                        {item.product.sizes.map((s) => <option key={s.label} value={s.label}>{s.label}</option>)}
                      </select>
                    </label>
                  ) : (
                    <span className="text-muted-foreground">Tamanho {item.size}</span>
                  )}
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex h-9 items-center rounded-full border border-border">
                    <button type="button" aria-label="Diminuir" className="flex h-9 w-9 items-center justify-center" onClick={() => updateItem(item.key, { quantity: item.quantity - 1 })}><Minus className="h-3.5 w-3.5" /></button>
                    <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                    <button type="button" aria-label="Aumentar" className="flex h-9 w-9 items-center justify-center" onClick={() => updateItem(item.key, { quantity: item.quantity + 1 })}><Plus className="h-3.5 w-3.5" /></button>
                  </div>
                  <span className="font-semibold text-wine">{formatBRL(item.unitPrice * item.quantity)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <aside className="h-fit space-y-4 rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-36">
          <h2 className="text-2xl font-semibold">Resumo</h2>
          <CouponForm />
          <TotalsBlock />
          <Link to="/checkout" className="flex h-12 w-full items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground shadow-soft">Finalizar compra</Link>
          <Link to="/categorias" className="block text-center text-sm text-primary hover:underline">Continuar comprando</Link>
        </aside>
      </div>
    </>
  );
}
