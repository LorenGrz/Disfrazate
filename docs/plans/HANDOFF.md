# Handoff - Disfrazate

<!--
First file a new session reads after AGENTS.md when work is mid-flight. Update it whenever
work pauses mid-task - before stopping, not after (see AGENTS.md "Documentation rules").
Keep it current rather than complete: stale beats missing, but wrong is worse than either,
so replace sections instead of only appending to them.
-->

Last updated: 2026-12-20

## Current state

En producción (https://disfrazate.vercel.app) en **modo mantenimiento** (ADR 0005): el proyecto de Supabase y el endpoint y el bucket de SageMaker se borraron.

- Se ven enteros: landing, catálogo de 60 disfraces con fotos, fichas `/disfraz/[slug]`, buscador y `/buscar`, `/terminos`.
- Franja de aviso arriba del nav en todas las páginas.
- Apagados: "Scrapear disfraz" (texto en lugar del botón), los botones "Disfrazame", el probador `/disfrazate` (aviso con link al catálogo) y toda la API: `proxy.ts` responde 503 `{ error: { kind: "maintenance", message } }` en `/api/*`.
- El runbook del evento (`docs/runbook-evento.md`) está obsoleto hasta que haya backend nuevo.
- Los disfraces scrapeados (`s-…`) ya no existen: `/disfraces` muestra solo los 60 estáticos.

## Active plan

Ninguno en curso. Último plan: [`2026-10-27-prompt-expresion-y-runbook.md`](../superpowers/plans/2026-10-27-prompt-expresion-y-runbook.md). Último cambio: modo mantenimiento (rama `fix/22-modo-mantenimiento`, ADR 0005).

## Pending work

1. **Decidir el backend nuevo** (o dejar la app así). Para salir del mantenimiento: nuevo proyecto de Supabase con `supabase/migrations/`, endpoint de imágenes, variables en Vercel, `NEXT_PUBLIC_MAINTENANCE=off` y redeploy.
2. **Fase 3, muro en vivo** (tabla `generations` + Supabase Realtime): pendiente, depende del backend nuevo.
3. **Fase 5, presentación .pptx** (~10 slides, graciosa), con imágenes reales generadas del equipo.

Los datos de participantes (bucket `participantes`, tabla `generations`) se fueron con el proyecto de Supabase borrado.

## How to resume

1. Read `AGENTS.md`, then `.agents/CONTEXT.md`.
2. Read the active plan above (if any) and its spec in `docs/superpowers/specs/`.
3. Check `docs/decisions/` for any ADR relevant to the area you're about to touch.
4. Pick up "Pending work" from the top.
