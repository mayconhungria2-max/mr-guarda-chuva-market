import { useState } from "react";
import { BadgeCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import rosa from "@/assets/reviews/guarda-chuva-rosa-em-casa.webp.asset.json";
import verde from "@/assets/reviews/guarda-chuva-verde-na-chuva.webp.asset.json";
import azul from "@/assets/reviews/guarda-chuva-azul-fechado.webp.asset.json";
import cabo from "@/assets/reviews/cabo-guarda-chuva-invertido.webp.asset.json";
import vinho from "@/assets/reviews/guarda-chuva-vinho-aberto.webp.asset.json";
import lilas from "@/assets/reviews/estrutura-guarda-chuva-lilas.webp.asset.json";

export type Review = {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  date: string;
  photo: string;
  photoAlt: string;
  /** true somente quando a compra for confirmada no sistema de pedidos */
  verified: boolean;
  /** conteúdo demonstrativo, substituir por avaliações reais */
  demo: boolean;
};

// Exemplos demonstrativos — substitua por avaliações reais de compradores.
export const REVIEWS: Review[] = [
  { id: "1", author: "Exemplo de cliente", rating: 5, comment: "Chegou tudo certinho, gostei bastante!", date: "2026-11-18", photo: rosa.url, photoAlt: "Guarda-chuva rosa com cortina aberto em casa", verified: false, demo: true },
  { id: "2", author: "Exemplo de cliente", rating: 5, comment: "Gostei da qualidade, exatamente como esperava.", date: "2026-11-12", photo: verde.url, photoAlt: "Guarda-chuva verde com cortina usado na chuva", verified: false, demo: true },
  { id: "3", author: "Exemplo de cliente", rating: 5, comment: "Produto muito bonito, chegou bem embalado.", date: "2026-11-05", photo: azul.url, photoAlt: "Guarda-chuva azul fechado ao lado da embalagem", verified: false, demo: true },
  { id: "4", author: "Exemplo de cliente", rating: 4, comment: "Chegou antes do prazo e veio tudo perfeito.", date: "2026-10-29", photo: cabo.url, photoAlt: "Mão segurando o cabo em C do guarda-chuva invertido", verified: false, demo: true },
  { id: "5", author: "Exemplo de cliente", rating: 5, comment: "Muito bom, recomendo!", date: "2026-10-21", photo: vinho.url, photoAlt: "Guarda-chuva vinho com cabo de madeira aberto no parque", verified: false, demo: true },
  { id: "6", author: "Exemplo de cliente", rating: 5, comment: "Acabamento caprichado, a estrutura é firme.", date: "2026-10-14", photo: lilas.url, photoAlt: "Parte interna prateada do guarda-chuva lilás", verified: false, demo: true },
];

const PAGE = 3;

function Stars({ value }: { value: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${value} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" className={`h-4 w-4 ${n <= value ? "fill-gold text-gold" : "text-border"}`} />
      ))}
    </span>
  );
}

export function CustomerReviews({ reviews = REVIEWS }: { reviews?: Review[] }) {
  const [shown, setShown] = useState(PAGE);
  if (!reviews.length) return null;
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  const hasDemo = reviews.some((r) => r.demo);
  return (
    <section aria-labelledby="reviews-title" className="mx-auto max-w-7xl px-4 pt-16">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Quem comprou</p>
          <h2 id="reviews-title" className="text-3xl font-semibold text-wine md:text-4xl">Avaliações de clientes</h2>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-2xl font-semibold text-wine">{avg.toFixed(1)}</span>
          <Stars value={Math.round(avg)} />
          <span className="text-muted-foreground">({reviews.length})</span>
        </div>
      </div>
      {hasDemo && <p className="mb-4 text-xs text-muted-foreground">Avaliações de exemplo — em breve serão substituídas por avaliações reais de compradores.</p>}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.slice(0, shown).map((r) => (
          <li key={r.id} className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            <img src={r.photo} alt={r.photoAlt} loading="lazy" decoding="async" width={720} height={960} className="aspect-[4/5] w-full object-cover" />
            <div className="space-y-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <Stars value={r.rating} />
                <time dateTime={r.date} className="text-xs text-muted-foreground">{new Date(r.date + "T12:00:00").toLocaleDateString("pt-BR")}</time>
              </div>
              <p className="text-base leading-relaxed text-foreground">“{r.comment}”</p>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="font-medium text-foreground">{r.author}</span>
                {r.verified && !r.demo && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-primary"><BadgeCheck className="h-4 w-4" /> Compra verificada</span>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
      {shown < reviews.length && (
        <div className="mt-6 text-center">
          <Button variant="outline" className="rounded-full px-6" onClick={() => setShown((s) => s + PAGE)}>Ver mais avaliações</Button>
        </div>
      )}
    </section>
  );
}
