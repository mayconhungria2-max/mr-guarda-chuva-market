import { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import azul from "@/assets/reviews/azul-aberto.webp.asset.json";
import preto from "@/assets/reviews/cliente-preto-aberto.webp.asset.json";
import interno from "@/assets/reviews/interno-reforcado.webp.asset.json";
import transpRosa from "@/assets/reviews/transparente-rosa-fechado.webp.asset.json";
import transpAberto from "@/assets/reviews/transparente-aberto.webp.asset.json";
import transpRua from "@/assets/reviews/transparente-rua.webp.asset.json";
import branco from "@/assets/reviews/branco-fechado.webp.asset.json";
import brancoCabo from "@/assets/reviews/branco-cabo.webp.asset.json";
import vermelho from "@/assets/reviews/vermelho-aberto.webp.asset.json";
import video from "@/assets/reviews/avaliacao-cliente-video.mp4.asset.json";
import videoCapa from "@/assets/reviews/avaliacao-cliente-video-capa.webp.asset.json";
import marinho from "@/assets/reviews/marinho-mesa.webp.asset.json";

type Review = { id: string; author: string; variant?: string; rating: number; comment: string; photo: string; photoAlt: string; video?: string };

const REVIEWS: Review[] = [
  { id: "v1", author: "T**a", variant: "Vermelho", rating: 5, comment: "Chegou certinho, cor linda e o cabo é bem firme. Gostei muito!", photo: videoCapa.url, photoAlt: "Vídeo da cliente mostrando o guarda-chuva vermelho", video: video.url },
  { id: "1", author: "M**S *** R**A", variant: "Preto", rating: 5, comment: "Gostei, muito leve e realmente funciona como está na descrição, material de ótima qualidade.", photo: preto.url, photoAlt: "Cliente sorrindo com guarda-chuva preto aberto na rua" },
  { id: "2", author: "f**z", variant: "Cinza", rating: 5, comment: "Adorei, cor linda, muito reforçado, entrega tudo que diz. 10/10", photo: interno.url, photoAlt: "Parte interna cinza com varetas amarelas reforçadas" },
  { id: "3", author: "A**a", variant: "Azul", rating: 5, comment: "A sombrinha é bem bonita. Forte, em duas cores, uma por fora e outra por dentro. Tecido bom, o cabo abre e fecha pra você pendurar. Tamanho ótimo e os varões são bem bons.", photo: azul.url, photoAlt: "Guarda-chuva azul aberto" },
  { id: "4", author: "J**e", variant: "Transparente rosa", rating: 5, comment: "Lindo demais, chegou bem embalado e é bem resistente. Minha filha amou!", photo: transpRosa.url, photoAlt: "Guarda-chuva transparente com borda rosa fechado na mão" },
  { id: "5", author: "C**a", variant: "Branco", rating: 5, comment: "Muito elegante, abre e fecha no botão super fácil. Cabe na bolsa.", photo: brancoCabo.url, photoAlt: "Guarda-chuva branco automático fechado" },
  { id: "6", author: "R**o", variant: "Vermelho", rating: 5, comment: "Grande e firme, aguentou vento forte sem virar. Recomendo.", photo: vermelho.url, photoAlt: "Guarda-chuva vermelho e preto aberto" },
  { id: "7", author: "B**a", variant: "Transparente", rating: 5, comment: "Dá pra ver tudo mesmo com chuva, amei o modelo bolha. Chegou antes do prazo.", photo: transpRua.url, photoAlt: "Cliente na rua com guarda-chuva transparente de borda rosa" },
  { id: "8", author: "L**s", variant: "Marinho", rating: 5, comment: "Compacto, leve e o automático funciona muito bem. Veio bem protegido.", photo: marinho.url, photoAlt: "Guarda-chuva marinho compacto fechado ao lado da embalagem" },
  { id: "9", author: "P**i", variant: "Branco", rating: 4, comment: "Bonito e bem acabado, a capinha também é ótima.", photo: branco.url, photoAlt: "Guarda-chuva branco fechado com capa" },
  { id: "10", author: "D**a", variant: "Transparente", rating: 5, comment: "Estrutura firme e bem fácil de abrir. Exatamente como na foto.", photo: transpAberto.url, photoAlt: "Guarda-chuva transparente aberto no chão" },
];

const PAGE = 4;

function Stars({ value }: { value: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${value} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" className={`h-4 w-4 ${n <= value ? "fill-gold text-gold" : "text-border"}`} />
      ))}
    </span>
  );
}

export function CustomerReviews() {
  const [shown, setShown] = useState(PAGE);
  const avg = REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length;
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
          <span className="text-muted-foreground">({REVIEWS.length})</span>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {REVIEWS.slice(0, shown).map((r) => (
          <li key={r.id} className="overflow-hidden rounded-2xl border border-border bg-card">
            {r.video ? (
              <video src={r.video} poster={r.photo} controls muted playsInline preload="none" aria-label={r.photoAlt} className="aspect-[4/5] w-full bg-secondary object-cover" />
            ) : (
            <img src={r.photo} alt={r.photoAlt} loading="lazy" decoding="async" width={600} height={750} className="aspect-[4/5] w-full object-cover" />
            )}
            <div className="space-y-2 p-3 sm:p-4">
              <Stars value={r.rating} />
              <p className="text-sm leading-relaxed text-foreground">“{r.comment}”</p>
              <p className="text-xs text-muted-foreground"><span className="font-medium text-foreground">{r.author}</span>{r.variant ? ` · ${r.variant}` : ""}</p>
            </div>
          </li>
        ))}
      </ul>
      {shown < REVIEWS.length && (
        <div className="mt-6 text-center">
          <Button variant="outline" className="rounded-full px-6" onClick={() => setShown((s) => s + PAGE)}>Ver mais avaliações</Button>
        </div>
      )}
    </section>
  );
}
