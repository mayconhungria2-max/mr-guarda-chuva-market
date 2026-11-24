import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={cn("h-9 w-9", className)}>
      <circle cx="24" cy="24" r="23" className="fill-wine" />
      <path d="M10 24a14 14 0 0 1 28 0c-2.3-1.6-4.6-1.6-7 0-2.3-1.6-4.7-1.6-7 0-2.3-1.6-4.7-1.6-7 0-2.4-1.6-4.7-1.6-7 0Z" className="fill-primary" />
      <path d="M24 10v-2.5" className="stroke-gold" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 24v11a3 3 0 0 1-6 0" fill="none" className="stroke-gold" strokeWidth="2" strokeLinecap="round" />
      <path d="M12.5 25.5v8M35.5 25.5v8" className="stroke-wine-foreground/60" strokeWidth="1.2" strokeDasharray="1.5 2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2", className)} aria-label="Mr Guarda Chuva — início">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-semibold tracking-tight text-wine sm:text-2xl">Mr Guarda Chuva</span>
        <span className="hidden text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:block">proteção com estilo</span>
      </span>
    </Link>
  );
}
