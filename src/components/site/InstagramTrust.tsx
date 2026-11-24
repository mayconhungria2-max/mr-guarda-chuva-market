import { Instagram } from "lucide-react";
import { STORE } from "@/lib/store-config";
import { LogoMark } from "./Logo";

const PILLARS = [
  "Proteção com estilo",
  "Guarda-chuvas para todos os momentos",
  "Qualidade, praticidade e elegância",
  "Escolha o seu",
];

export function InstagramTrust() {
  return (
    <section aria-labelledby="trust-title" className="mx-auto max-w-7xl px-4 pt-16">
      <div className="grid overflow-hidden rounded-[2rem] bg-wine text-wine-foreground md:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Confiança</p>
          <h2 id="trust-title" className="text-3xl font-semibold leading-tight md:text-4xl">
            Milhares de pessoas confiam no nosso trabalho
          </h2>
          <p className="max-w-md text-wine-foreground/80">
            São {STORE.instagramFollowers} seguidores vendo modelos novos, clientes usando e cada pedido sair daqui com cuidado.
          </p>
          <a
            href={STORE.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-gold px-6 font-semibold text-gold-foreground"
          >
            <Instagram className="h-4 w-4" /> Seguir {STORE.instagramHandle}
          </a>
        </div>
        <div className="flex items-center justify-center bg-secondary/40 p-6 md:p-10">
          <div className="w-full max-w-xs rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-soft">
            <div className="flex items-center gap-3">
              <LogoMark className="h-12 w-12" />
              <div className="min-w-0">
                <p className="font-display text-lg font-semibold text-wine">{STORE.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {STORE.instagramHandle} · {STORE.instagramFollowers} seguidores
                </p>
              </div>
            </div>
            <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
              {PILLARS.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <a
              href={STORE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex h-10 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground"
            >
              <Instagram className="h-4 w-4" /> Ver perfil
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
