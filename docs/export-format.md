# Formatos de exportación
- **JSON enriquecido** (`POST /api/export-analysis-json`): incluye `{ generatedAt, source, analysis }`.
- **HTML imprimible** (`POST /api/export-report`): cabecera, marcador, minutos, resumen, calidad; apto para impresión o conversión a PDF.
- Exportaciones son en memoria, sin persistencia.
