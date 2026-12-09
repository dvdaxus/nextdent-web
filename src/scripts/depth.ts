/**
 * Activa img-auto-parallax sobre las fotos marcadas con [data-depth-photo].
 *
 * Reglas (brief + ui-ux-pro-max `parallax-subtle` / `excessive-motion`):
 * - Solo escritorio con puntero fino; nunca en móvil ni con prefers-reduced-motion.
 * - La librería se descarga cuando la primera foto se acerca al viewport.
 * - Mapa de profundidad precalculado → renderer WebGL, sin modelo ni WebGPU.
 * - El overlay es decorativo (aria-hidden): el <picture> de abajo conserva el alt.
 */
const QUERY = '(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

const holders = Array.from(document.querySelectorAll<HTMLElement>('[data-depth-photo]'));

function hasWebGL(): boolean {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
}

let ready: Promise<void> | undefined;
function loadLibrary(): Promise<void> {
  ready ??= import('img-auto-parallax').then(({ defineImgAutoParallax }) => {
    defineImgAutoParallax();
  });
  return ready;
}

function enhance(holder: HTMLElement) {
  if (holder.querySelector('img-auto-parallax')) return;
  const el = document.createElement('img-auto-parallax');
  el.setAttribute('src', holder.dataset.src ?? '');
  el.setAttribute('src-depth', holder.dataset.depth ?? '');
  el.setAttribute('alt', '');
  el.setAttribute('aria-hidden', 'true');
  el.setAttribute('renderer', 'webgl');
  el.setAttribute('trigger', 'scroll hover');
  el.setAttribute('strength', holder.dataset.strength ?? '0.02');
  el.setAttribute('focus-depth', holder.dataset.focus ?? '0.35');
  el.setAttribute('smoothing', '220');
  el.className = 'depth-layer';
  el.addEventListener('parallax-ready', () => holder.setAttribute('data-depth-live', ''), { once: true });
  // Si algo falla, queda la foto normal de debajo.
  el.addEventListener('parallax-error', () => el.remove(), { once: true });
  holder.append(el);
}

if (holders.length && window.isSecureContext && matchMedia(QUERY).matches && hasWebGL()) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        loadLibrary()
          .then(() => enhance(entry.target as HTMLElement))
          .catch(() => {});
      }
    },
    { rootMargin: '300px 0px' },
  );
  // Tras la carga: la librería nunca compite con el LCP ni con las fuentes.
  const start = () => holders.forEach((h) => io.observe(h));
  const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 200));
  if (document.readyState === 'complete') idle();
  else addEventListener('load', idle, { once: true });
}
