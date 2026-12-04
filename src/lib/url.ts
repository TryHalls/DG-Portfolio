/** Prefija rutas internas con la base del despliegue (p. ej. /DG-Portfolio/ en GitHub Pages). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}
