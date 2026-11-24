import { Link } from "@tanstack/react-router";
import { MEASUREMENT_LABELS, hasMeasurements, type Measurements, type Product } from "@/lib/catalog";

export const MEASURES_PENDING = "Medidas em atualização";

export function MeasurementsTable({ product }: { product: Product }) {
  return (
    <div className="space-y-4">
      {product.sizes.map((size) => (
        <div key={size.label} className="rounded-xl border border-border bg-card p-4">
          <p className="mb-2 text-sm font-semibold">
            Tamanho {size.label}
            {size.description ? <span className="font-normal text-muted-foreground"> · {size.description}</span> : null}
          </p>
          {hasMeasurements(size) ? (
            <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {(Object.keys(MEASUREMENT_LABELS) as (keyof Measurements)[])
                .filter((k) => size.measurements?.[k])
                .map((k) => (
                  <div key={k} className="contents">
                    <dt className="text-muted-foreground">{MEASUREMENT_LABELS[k]}</dt>
                    <dd className="font-medium">{size.measurements?.[k]}</dd>
                  </div>
                ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">{MEASURES_PENDING}</p>
          )}
        </div>
      ))}
      <Link to="/guia-de-tamanhos" className="inline-block text-sm font-medium text-primary underline-offset-4 hover:underline">
        Ver guia de tamanhos completo
      </Link>
    </div>
  );
}
