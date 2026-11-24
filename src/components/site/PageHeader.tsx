import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageHeader({ title, subtitle, crumb }: { title: string; subtitle?: string; crumb?: string }) {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-6 pt-6 md:pt-10">
      <nav aria-label="Você está em" className="mb-3 flex items-center gap-1 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-primary">Início</Link>
        <ChevronRight className="h-3 w-3" />
        <span>{crumb ?? title}</span>
      </nav>
      <h1 className="text-4xl font-semibold text-wine md:text-5xl">{title}</h1>
      {subtitle ? <p className="mt-2 max-w-2xl text-muted-foreground">{subtitle}</p> : null}
    </div>
  );
}
