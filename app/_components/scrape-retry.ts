import { isMaintenanceError } from "@/lib/maintenance";

/**
 * El buscador ofrece "Reintentar" solo ante un 503 o 504 pasajero. El 503 de
 * mantenimiento no se reintenta (ADR 0005).
 */
export function canRetryScrape(status: number, body: unknown): boolean {
  return (status === 503 || status === 504) && !isMaintenanceError(body);
}
