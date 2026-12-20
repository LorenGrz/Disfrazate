import { NextResponse, type NextRequest } from "next/server";
import { maintenanceResponse } from "@/lib/api-response.server";
import { getCostume } from "@/lib/catalog";
import { isCustomSlug } from "@/lib/custom-costume";
import { MAINTENANCE } from "@/lib/maintenance";

/**
 * Dos trabajos antes del render:
 *
 * - `/api/*`: en modo mantenimiento toda la API responde 503 acá, así ninguna
 *   ruta (ni una nueva) puede olvidarse el corte (ADR 0005).
 * - `/disfraz/[slug]` hace streaming (loading.tsx), y después de empezar a
 *   streamear ya no se puede cambiar el status. Un slug desconocido se
 *   resuelve acá para devolver un 404 de verdad.
 *
 * Los slugs scrapeados (`s-…`) viven en Supabase y el proxy no los consulta:
 * se deja pasar todo slug con ese formato y la página hace `notFound()`. Un
 * slug scrapeado inexistente devuelve 200 con la página de no encontrado:
 * es aceptable (no hay nada que indexar ni que romper).
 */
export function proxy(request: NextRequest) {
  const [, section, rawSlug] = request.nextUrl.pathname.split("/");
  if (section === "api") {
    return MAINTENANCE ? maintenanceResponse() : NextResponse.next();
  }
  let slug = rawSlug ?? "";
  try {
    slug = decodeURIComponent(slug);
  } catch {
    // slug malformado: no existe
  }
  if (getCostume(slug) || isCustomSlug(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/disfraz-no-encontrado", request.url));
}

export const config = {
  matcher: ["/disfraz/:slug", "/api/:path*"],
};
