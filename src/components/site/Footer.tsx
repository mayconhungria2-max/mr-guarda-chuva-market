import { Link } from "@tanstack/react-router";
import { STORE, whatsappLink } from "@/lib/store-config";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary/60 pb-24 md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="text-sm text-muted-foreground">Guarda-chuvas para todos os dias de chuva: com cortina, compactos, clássicos, infantis e premium.</p>
        </div>
        <div>
          <h3 className="mb-3 font-sans text-sm font-semibold uppercase tracking-wider">Loja</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/categorias" className="hover:text-primary">Todas as categorias</Link></li>
            <li><Link to="/categoria/$slug" params={{ slug: "com-cortina" }} className="hover:text-primary">Com cortina</Link></li>
            <li><Link to="/categoria/$slug" params={{ slug: "infantis" }} className="hover:text-primary">Infantis</Link></li>
            <li><Link to="/guia-de-tamanhos" className="hover:text-primary">Guia de tamanhos</Link></li>
            <li><Link to="/favoritos" className="hover:text-primary">Favoritos</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-sans text-sm font-semibold uppercase tracking-wider">Ajuda</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/rastrear-pedido" className="hover:text-primary">Acompanhar pedido</Link></li>
            <li><Link to="/faq" className="hover:text-primary">Perguntas frequentes</Link></li>
            <li><Link to="/politicas/$slug" params={{ slug: "trocas-e-devolucoes" }} className="hover:text-primary">Trocas e devoluções</Link></li>
            <li><Link to="/politicas/$slug" params={{ slug: "envio" }} className="hover:text-primary">Política de envio</Link></li>
            <li><Link to="/politicas/$slug" params={{ slug: "privacidade" }} className="hover:text-primary">Privacidade</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-sans text-sm font-semibold uppercase tracking-wider">Fale com a gente</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/sobre" className="hover:text-primary">Sobre a Mr Guarda Chuva</Link></li>
            <li><Link to="/contato" className="hover:text-primary">Contato</Link></li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-primary">WhatsApp {STORE.whatsappDisplay}</a></li>
            <li><a href={STORE.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-primary">Instagram {STORE.instagramHandle}</a></li>
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">Pagamento: Pix · Cartão de crédito · Boleto</p>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Mr Guarda Chuva. Todos os direitos reservados.</div>
    </footer>
  );
}
