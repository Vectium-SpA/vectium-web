'use client';

import { useEffect } from 'react';
import type { Idioma } from '@/lib/idioma/rutas';
import { ponerActual } from './actual';

export type PaginaAnimada = 'inicio' | 'soluciones' | 'clientes' | 'cotizar';

/** Lo que devuelve cada escena: cómo ir a un tramo y cómo apagarse. */
export interface Escena {
  irA(id: string, suave?: boolean): boolean;
  destruir(): void;
}

// Cada escena es un archivo aparte: se descarga después de que el texto ya se ve.
const ESCENAS: Record<PaginaAnimada, () => Promise<{ iniciar(raiz: HTMLElement, idioma: Idioma): Escena }>> = {
  inicio: () => import('./escenas/inicio'),
  soluciones: () => import('./escenas/soluciones'),
  clientes: () => import('./escenas/clientes'),
  cotizar: () => import('./escenas/cotizar'),
};

export function Animacion({ pagina, idioma }: { pagina: PaginaAnimada; idioma: Idioma }) {
  useEffect(() => {
    const raiz = document.querySelector<HTMLElement>('.vx')!;
    let escena: Escena | null = null;
    let vigente = true;
    // Si algo falla, la página queda como texto corrido en vez de quedar a medias.
    const aLectura = () => {
      escena?.destruir();
      escena = null;
      ponerActual(null);
      raiz.dataset.lectura = '';
    };
    raiz.addEventListener('vx:lectura', aLectura);
    ESCENAS[pagina]()
      .then(({ iniciar }) => {
        if (!vigente || raiz.dataset.lectura !== undefined) return;
        escena = iniciar(raiz, idioma);
        const ancla = location.hash.slice(1);
        if (ancla) escena.irA(ancla, false);
        ponerActual(escena);
      })
      .catch((e) => {
        console.error('[Sitio] No partió la animación:', e);
        if (vigente) aLectura();
      });
    return () => {
      vigente = false;
      raiz.removeEventListener('vx:lectura', aLectura);
      ponerActual(null);
      escena?.destruir();
    };
  }, [pagina, idioma]);
  return null;
}
