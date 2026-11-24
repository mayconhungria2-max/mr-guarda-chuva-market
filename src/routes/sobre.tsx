import { createFileRoute, Link } from "@tanstack/react-router";
import { IMAGES } from "@/lib/catalog";
import { PageHeader } from "@/components/site/PageHeader";
import { pageMeta } from "@/components/site/headMeta";

export const Route = createFileRoute("/sobre")({
  head: () => ({ meta: pageMeta("Sobre nós", "Conheça a Mr Guarda Chuva: guarda-chuvas com cortina, clássicos, compactos e infantis para todos os estilos.") }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader title="Sobre a Mr Guarda Chuva" crumb="Sobre" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
        <div className="space-y-4 text-muted-foreground">
          <p className="font-display text-2xl text-wine">Chuva não precisa estragar o seu dia.</p>
          <p>A Mr Guarda Chuva nasceu para reunir, em um só lugar, guarda-chuvas para todos os estilos e necessidades: dos modelos com cortina transparente que protegem o corpo inteiro aos compactos que cabem na bolsa, passando pelos clássicos, infantis, resistentes ao vento e com proteção UV.</p>
          <p>Escolhemos cada modelo pensando em proteção, beleza e praticidade, e estamos sempre por perto no WhatsApp para ajudar você a escolher.</p>
          <Link to="/categorias" className="inline-flex h-11 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground">Conhecer a coleção</Link>
        </div>
        <img src={IMAGES.heroAlt} alt="Cliente protegido por guarda-chuva com cortina em rua chuvosa" className="w-full rounded-[2rem] object-cover" />
      </div>
    </>
  );
}
