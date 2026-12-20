import Link from "next/link";
import { MAINTENANCE_MESSAGE } from "@/lib/maintenance";

/** Franja de obra arriba de todo, en todas las páginas (ADR 0005). */
export function MaintenanceBanner() {
  return (
    <aside aria-label="Aviso de mantenimiento" className="maintenance-strip">
      <p className="gutter max-w-[60ch] py-3 text-small font-medium">
        {MAINTENANCE_MESSAGE}
      </p>
    </aside>
  );
}

type ScraperPausedProps = {
  /** Con resultados en el archivo no hace falta decir nada más. */
  hasResults: boolean;
};

/** Reemplaza el botón "Scrapear" del buscador mientras no hay backend. */
export function ScraperPaused({ hasResults }: ScraperPausedProps) {
  if (hasResults) return null;
  return (
    <div className="mt-8 flex flex-col items-start gap-3">
      <p className="display text-h3">No lo tenemos. Todavía.</p>
      <p className="max-w-xl">
        El scraper está en mantenimiento: por ahora no sumamos disfraces nuevos
        al archivo.
      </p>
    </div>
  );
}

/** Reemplaza el portón y la cámara de /disfrazate mientras no hay backend. */
export function ProbadorPaused() {
  return (
    <section className="flex max-w-xl flex-col items-start gap-6">
      <h2 className="display text-h3">Cerrado por mantenimiento</h2>
      <p>
        Por ahora no se pueden generar disfraces. El catálogo sigue abierto:
        elegí uno y mirá dónde conseguirlo.
      </p>
      <Link href="/disfraces" className="btn btn-accent press">
        Ver los disfraces
      </Link>
    </section>
  );
}
