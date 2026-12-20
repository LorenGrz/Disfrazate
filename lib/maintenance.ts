/**
 * Modo mantenimiento: la app se sigue viendo entera (catálogo, buscador,
 * fichas), pero nada llama a Supabase, SageMaker ni Bedrock. Las rutas
 * `app/api/*` responden 503 y los flujos que las usaban muestran un aviso.
 *
 * Prendido por defecto. Se apaga con `NEXT_PUBLIC_MAINTENANCE=off` (o `false`,
 * `0`) en el build: el prefijo `NEXT_PUBLIC_` lo inyecta también en el cliente.
 * ADR 0005.
 */
import type { ApiErrorKind } from "./api-schemas";

const OFF_VALUES: ReadonlySet<string> = new Set(["off", "false", "0"]);

export function isMaintenanceOn(raw: string | undefined): boolean {
  return !OFF_VALUES.has((raw ?? "").trim().toLowerCase());
}

export const MAINTENANCE = isMaintenanceOn(process.env.NEXT_PUBLIC_MAINTENANCE);

export const MAINTENANCE_MESSAGE =
  "Disfrazate está en mantenimiento: podés recorrer el catálogo, pero por ahora no se pueden generar disfraces.";

/** `kind` del 503 de mantenimiento; atado a `ApiErrorKind` para que un rename no compile. */
export const MAINTENANCE_KIND = "maintenance" satisfies ApiErrorKind;

/**
 * El cuerpo es el 503 de mantenimiento (`{ error: { kind: "maintenance" } }`):
 * los clientes muestran el mensaje y no ofrecen reintentar.
 */
export function isMaintenanceError(body: unknown): boolean {
  if (typeof body !== "object" || body === null || !("error" in body)) {
    return false;
  }
  const { error } = body;
  return (
    typeof error === "object" &&
    error !== null &&
    "kind" in error &&
    error.kind === MAINTENANCE_KIND
  );
}
