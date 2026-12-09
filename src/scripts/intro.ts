/**
 * Intro del logo (pieza firma de la demo).
 * - Una vez por sesión, ≤ 1,6 s; nunca con prefers-reduced-motion; sin JS no existe.
 * - No bloquea nada: el contenido ya está pintado debajo (no retrasa el LCP).
 * - Clic, tecla o scroll la terminan al instante.
 * - Final FLIP: el logo grande se encoge y vuela al sitio del logo del header.
 */
const KEY = 'nd-intro-visto';
const overlay = document.getElementById('logo-intro');
const target = document.querySelector<HTMLElement>('.site-header .logo-link .logo');

function seen(): boolean {
  try {
    if (sessionStorage.getItem(KEY)) return true;
    sessionStorage.setItem(KEY, '1');
  } catch {
    /* almacenamiento bloqueado: se muestra igual, una vez por carga */
  }
  return false;
}

if (overlay && target && !matchMedia('(prefers-reduced-motion: reduce)').matches && !seen()) {
  const root = document.documentElement;
  const big = overlay.querySelector<HTMLElement>('.logo');
  let done = false;
  const timers: number[] = [];

  const finish = () => {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    overlay.hidden = true;
    root.classList.remove('intro-running');
    removeEventListener('pointerdown', finish);
    removeEventListener('keydown', finish);
    removeEventListener('wheel', finish);
    removeEventListener('touchmove', finish);
  };

  const fly = () => {
    if (done || !big) return finish();
    // FLIP: First (grande, centrado) → Last (el header) → Invert → Play.
    const from = big.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const scale = to.height / from.height;
    big.classList.add('is-flying');
    overlay.classList.add('is-leaving');
    big.style.transform = `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${scale})`;
    big.addEventListener('transitionend', finish, { once: true });
    timers.push(window.setTimeout(finish, 450));
  };

  root.classList.add('intro-running');
  overlay.hidden = false;
  timers.push(window.setTimeout(fly, 1320));
  addEventListener('pointerdown', finish, { passive: true });
  addEventListener('keydown', finish);
  addEventListener('wheel', finish, { passive: true });
  addEventListener('touchmove', finish, { passive: true });
}
