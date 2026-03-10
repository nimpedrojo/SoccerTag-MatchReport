# Despliegue en VPS (guía rápida)
1. Instalar Node 20 y pnpm.
2. Clonar el repo y configurar variables de entorno si aplica.
3. `pnpm install && pnpm build`.
4. Ejecutar `pnpm start` detrás de un reverse proxy (Nginx) sirviendo en puerto 3000.
5. Configurar HTTPS en el proxy.
6. Automatizar con systemd para el servicio Next.js.
