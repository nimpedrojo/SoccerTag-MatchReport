# Estrategia de testing
- **Unit tests (Vitest)**: validación Zod, normalización, marcador, minutos, agregaciones, disciplina, calidad, mapping de zonas.
- **Integration (Vitest)**: pipeline completo `validate -> normalize -> analyze -> summary`, exportación JSON enriquecido, HTML imprimible.
- **E2E (Playwright)**: flujo de carga de JSON, vista previa, generación de informe, visualización de marcador/minutos/timeline/campograma/heatmap, descarga de JSON enriquecido y reporte.
- Fixtures en `src/fixtures` para cubrir casos válidos e inválidos.
