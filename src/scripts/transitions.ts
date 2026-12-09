/**
 * Transición entre páginas (View Transitions cross-document, mejora progresiva).
 * Al ir de un listado a /servicios/<slug>, el nombre del servicio clicado se
 * transforma en el título (h1) de la página destino.
 * El @view-transition y el respeto a reduced-motion viven en global.css.
 */
type PageSwapEvent = Event & {
  viewTransition: { finished: Promise<void> } | null;
  activation: { entry: { url: string } } | null;
};

addEventListener('pageswap', (event) => {
  const e = event as PageSwapEvent;
  if (!e.viewTransition || !e.activation) return;
  const match = new URL(e.activation.entry.url).pathname.match(/^\/servicios\/([^/]+)/);
  if (!match) return;
  const source = document.querySelector<HTMLElement>(`[data-vt-service="${match[1]}"]`);
  if (!source) return;
  // Un nombre duplicado cancela la transición: se libera el h1 de esta página.
  const own = document.querySelector<HTMLElement>('.vt-service-title');
  if (own) own.style.viewTransitionName = 'none';
  source.style.viewTransitionName = 'service-title';
  // Limpieza para que la página vuelva sana desde el bfcache.
  e.viewTransition.finished.finally(() => {
    source.style.viewTransitionName = '';
    if (own) own.style.viewTransitionName = '';
  });
});
