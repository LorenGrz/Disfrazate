# 0005. Modo mantenimiento sin backend

## Status

Accepted

## Date

2026-12-20

## Context

El proyecto de Supabase (`custom_costumes`, `generations` y los buckets `catalogo` y `participantes`) se borró, y el endpoint y el bucket de SageMaker también. La web sigue publicada en Vercel y tiene que seguir viéndose igual, avisando que está en mantenimiento. Las variables de Supabase pueden seguir cargadas en Vercel apuntando a un proyecto que ya no existe, así que "sin variables, apagado" no alcanza.

## Decision

Un único flag, `NEXT_PUBLIC_MAINTENANCE`, leído en `lib/maintenance.ts` y **prendido por defecto**: solo `off`, `false` o `0` lo apagan. Con el flag prendido:

- todas las rutas `app/api/*` responden `503 { "error": "mantenimiento" }` antes de leer cookies, Supabase o AWS;
- `getSupabase()` devuelve `null`, así que las lecturas de disfraces scrapeados dan vacío y `saveGeneration` no guarda nada;
- el layout muestra una franja de aviso arriba del nav, el buscador cambia el botón "Scrapear" por un texto y `/disfrazate` cambia el portón y la cámara por un aviso con link al catálogo.

El código de Supabase, SageMaker y Bedrock queda intacto para una migración futura. Es `NEXT_PUBLIC_` porque el buscador y la franja también lo leen en el cliente; Next lo fija en el build, así que cambiarlo requiere un redeploy.

## Alternatives considered

- **Constante en el código** — más simple, pero revertir exige un commit; con la variable alcanza con cargarla en Vercel y redeployar.
- **Flag apagado por defecto** — un deploy sin la variable volvería a llamar a servicios que no existen y la app rompería. Se prefirió que olvidarse la variable deje la app en mantenimiento, no rota.
- **Reemplazar todo por una página de mantenimiento** — descartado: el catálogo, las fichas y el buscador no necesitan backend y se querían mantener.

## Consequences

- Los disfraces scrapeados (`s-…`) no se ven: `/disfraces` muestra los 60 del catálogo estático y `/disfraz/s-…` da "no encontrado".
- Para volver a tener backend: cargar `NEXT_PUBLIC_MAINTENANCE=off` (y las variables del nuevo backend) y redeployar. Mientras no haya proyecto de Supabase nuevo, apagar el flag rompe el scrapeo y el probador.
