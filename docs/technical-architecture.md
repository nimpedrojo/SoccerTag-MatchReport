# Arquitectura técnica
- **Capas**: validación (Zod) → normalización → análisis (score, minutos, agregaciones, calidad) → render (React) → exportación.
- **Dominio**: tipos y esquemas en `src/domain`; constantes de campo en `src/domain/constants/pitch-zones.ts`.
- **Lógica pura**: `src/analysis` contiene funciones puras reutilizables, sin dependencias de UI.
- **Presentación**: componentes en `src/components` divididos por contexto (report, pitch, etc.).
- **Rutas**: App Router Next.js, APIs en `src/app/api/*`.
- **Estado UI**: para el MVP ampliado se usa sessionStorage para transportar el análisis; preparado para incorporar zustand o server actions si crece.
- **CSS**: Tailwind para layout y utilidades, `globals.css` para estilos base.
- **Testing**: Vitest para unit/integration, Playwright para e2e.
