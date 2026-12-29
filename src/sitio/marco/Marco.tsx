'use client';

import { useEffect, useLayoutEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { equivalente, idiomaDe } from '@/lib/idioma/rutas';
import { controlActual } from '@/sitio/motor/actual';
import type { PaginaAnimada } from '@/sitio/motor/Animacion';
import { Barra } from './Barra';
import { pasar, puedePasar } from './paso';
import { Pie } from './Pie';

/** Las cuatro páginas animadas y su composición: tarjetas al costado o al centro. */
const ANIMADAS: Record<string, [PaginaAnimada, 'lado' | 'centro']> = {
  '/': ['inicio', 'lado'],
  '/soluciones': ['soluciones', 'centro'],
  '/clientes': ['clientes', 'centro'],
  '/cotizar': ['cotizar', 'lado'],
};

// Sin JavaScript la página se lee como texto corrido; con él, pasa a película antes de pintarse.
const A_PELICULA = "document.currentScript.parentElement.removeAttribute('data-lectura')";

const useAntesDePintar = typeof window === 'undefined' ? useEffect : useLayoutEffect;

interface Props {
  clase: string;
  /** `--letra` y `--letrat`, con sus reemplazos. */
  letras: CSSProperties;
  children: ReactNode;
}

export function Marco({ clase, letras, children }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const idioma = idiomaDe(pathname);
  const vista = ANIMADAS[idioma === 'es' ? pathname : equivalente(pathname)];
  const animada = Boolean(vista);
  const [pagina, comp] = vista ?? ['apoyo', 'centro'];
  const raiz = useRef<HTMLDivElement>(null);
  const filo = useRef<SVGSVGElement>(null);
  const llego = useRef<(() => void) | null>(null);

  useAntesDePintar(() => {
    raiz.current?.removeAttribute('data-lectura');
    raiz.current?.removeAttribute('data-fijo');
    llego.current?.();
    llego.current = null;
  }, [pathname]);

  // el scroll suave es global; aquí cada salto dice si va suave, y el cambio de página parte siempre arriba
  useAntesDePintar(() => {
    const { style } = document.documentElement;
    style.scrollBehavior = 'auto';
    return () => {
      style.scrollBehavior = '';
    };
  }, []);

  const alTocar = (e: MouseEvent) => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a || a.target === '_blank' || a.origin !== location.origin || a.dataset.sinPaso !== undefined) return;
    const url = new URL(a.href);

    if (url.pathname === location.pathname) {
      // misma página: se va al tramo de la película o al título de la página de texto
      const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
      const id = decodeURIComponent(url.hash.slice(1));
      const control = controlActual();
      if (!id) scrollTo({ top: 0, behavior });
      else if (!control?.irA(id)) document.getElementById(id)?.scrollIntoView({ behavior });
      e.preventDefault();
      history.replaceState(history.state, '', url.pathname + url.search + url.hash);
      return;
    }
    const destino = idiomaDe(url.pathname) === 'es' ? url.pathname : equivalente(url.pathname);
    if (!(destino in ANIMADAS) || !puedePasar() || !filo.current || llego.current) return;
    e.preventDefault();
    const cambio = new Promise<void>((r) => {
      llego.current = r;
      setTimeout(() => {
        llego.current = null;
        r();
      }, 2500);
    });
    void pasar(() => router.push(url.pathname + url.search + url.hash), cambio, filo.current);
  };

  return (
    <div
      ref={raiz}
      className={`vx ${clase}`}
      style={letras}
      data-pag={pagina}
      data-comp={comp}
      data-lectura=""
      suppressHydrationWarning
      onClickCapture={alTocar}
    >
      <script dangerouslySetInnerHTML={{ __html: A_PELICULA }} />
      <Barra key={pathname} idioma={idioma} pathname={pathname} animada={animada} />
      <main className={animada ? undefined : 'site-motion apoyo'}>{children}</main>
      <Pie key={pagina} idioma={idioma} animada={animada} />
      <svg ref={filo} className="filo" viewBox="-100 -100 200 200" aria-hidden="true">
        <path d="M-86.6-50H86.6L0 100Z" fill="none" stroke="#bcd6ff" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
