# SoccerTag Match Report

Aplicación Next.js 15 + React + TypeScript para generar informes post‑partido a partir de un JSON exportado de SoccerTag. Incluye validación con Zod, pipeline de análisis en memoria, campograma SVG, heatmap, cálculo de minutos jugados, calidad de datos, exportación HTML/JSON y tests con Vitest/Playwright.

## Stack
- Next.js 15 (App Router)
- React 18 + TypeScript estricto
- Tailwind CSS
- Zod para validación
- Vitest + Testing Library (unit/integration)
- Playwright (e2e)

## Estructura
```
src/
  app/             # rutas Next (upload, report, APIs)
  analysis/        # lógica pura: validación, normalización, cálculo
  domain/          # tipos, esquemas, constantes
  components/      # UI (pitch, report, shared)
  fixtures/        # JSONs de prueba
docs/              # especificaciones y arquitectura
tests/             # unit, integration, e2e
```

## Formato de entrada
Contrato completo en `docs/data-model.md` y esquemas Zod en `src/domain/schemas/match.ts`. El JSON debe incluir `meta`, `lineup`, `matchConfig`, `events`.

## Arrancar en local
```bash
pnpm install
pnpm dev
```
Abrir http://localhost:3000 y subir un JSON.

## Tests
```bash
pnpm test:unit        # vitest unit
pnpm test:integration # vitest integration
pnpm test:e2e         # playwright
```

## Build / producción
```bash
pnpm build
pnpm start
```

## Principales decisiones técnicas
- Validación temprana con Zod y separación estricta entre capas (validación, normalización, análisis, render).
- Tipado fuerte en `domain/types` para todas las derivadas.
- Campograma SVG construido en casa para control total y extensibilidad.
- Exportaciones sin base de datos: todo en memoria y disponible vía API/descarga.

## Limitaciones conocidas
- Sin persistencia ni autenticación.
- El campograma usa mapeo zonal predefinido; si cambia la codificación de zonas, actualizar `src/domain/constants/pitch-zones.ts`.
- Exportación PDF básica (HTML imprimible incluido, PDF opcional).

Más detalle en `docs/known-limitations.md` y `docs/future-roadmap.md`.
