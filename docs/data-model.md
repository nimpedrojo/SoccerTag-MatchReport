# Modelo de datos
- Tipos principales definidos en `src/domain/types/index.ts`.
- Esquema Zod de entrada en `src/domain/schemas/match.ts`.
- Normalización produce `NormalizedEvent` con `secondInPeriod`, `secondAbsolute`, `minuteLabel`, `team`, `zone`, `changeIn/out`.
- Resultado final de análisis: `MatchAnalysisResult` con meta, lineup, config, eventos normalizados, marcador, minutos, agregaciones, disciplina, ofensivo, puntos de campo, heatmap, resumen textual y calidad.
- Mapeo de zonas en `src/domain/constants/pitch-zones.ts` preparado para modificación futura.
