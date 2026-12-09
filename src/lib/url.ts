/**
 * Rutas internas con el prefijo de despliegue (base de Astro).
 * En GitHub Pages el sitio vive en /<repo>/, así que todo enlace o recurso que empieza en "/"
 * debe pasar por aquí. En un dominio propio (base "/") devuelve la ruta tal cual.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const withBase = (path: string): string => (path.startsWith('/') ? `${BASE}${path}` : path);
