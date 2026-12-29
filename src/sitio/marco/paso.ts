import { cuandoListo } from '@/sitio/motor/actual';

/**
 * Paso entre páginas: la que llega se abre por el triángulo del centro del logo, que crece
 * hasta cubrirlo todo. Usa View Transitions; donde no existen, la página cambia directo.
 */
const DURA = 1050;
const CURVA = 'cubic-bezier(.72,0,.18,1)';

export const puedePasar = () =>
  'startViewTransition' in document && !matchMedia('(prefers-reduced-motion: reduce)').matches;

export async function pasar(cambiar: () => void, cambio: Promise<void>, filo: SVGSVGElement) {
  const raiz = document.documentElement;
  raiz.classList.add('vx-paso');
  filo.classList.add('ve');
  const t = document.startViewTransition(async () => {
    cambiar();
    await cambio;
    // el navegador mantiene la foto anterior: se espera poco, el 3D termina de encender al abrirse
    await cuandoListo(500);
  });
  try {
    await t.ready;
    const R = Math.hypot(innerWidth, innerHeight) * 1.25;
    const tri = (r: number) =>
      `polygon(calc(50% - ${0.866 * r}px) calc(50% - ${0.5 * r}px),calc(50% + ${0.866 * r}px) calc(50% - ${0.5 * r}px),50% calc(50% + ${r}px))`;
    const o: KeyframeAnimationOptions = { duration: DURA, easing: CURVA, fill: 'both' };
    raiz.animate({ clipPath: [tri(0), tri(R)] }, { ...o, pseudoElement: '::view-transition-new(root)' });
    raiz.animate(
      { transform: ['none', 'scale(1.09)'], opacity: [1, 0.25] },
      { ...o, pseudoElement: '::view-transition-old(root)' },
    );
    filo.firstElementChild!.animate({ transform: ['scale(0)', `scale(${R / 100})`] }, { duration: DURA, easing: CURVA });
    await t.finished;
  } catch {
    // otra navegación la interrumpió: la página ya cambió igual
  } finally {
    raiz.classList.remove('vx-paso');
    filo.classList.remove('ve');
  }
}
