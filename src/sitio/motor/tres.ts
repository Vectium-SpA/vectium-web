import { Motor } from './webgl.js';

/** El motor 3D visto desde TypeScript. */
export interface Motor3D {
  pintar(uniformes: Record<string, unknown>, paneles: unknown[], global: { dia: number; vidrio: number; tinte: number[]; borde: number[] }): boolean;
  destruir(): void;
}

interface Pedido {
  raiz: HTMLElement;
  signal: AbortSignal;
  escena: string;
  comun?: string;
  extra?: string;
  texturas?: Record<string, HTMLVideoElement | HTMLImageElement>;
}

/** Enciende el motor. Sin WebGL2 devuelve null y la página muestra la imagen fija (`data-fijo`). */
export function encender(p: Pedido): Motor3D | null {
  const alFallar = () => {
    p.raiz.dataset.fijo = '';
  };
  const m = Motor({ ...p, lienzo: p.raiz.querySelector('.lienzo'), alFallar }) as Motor3D | null;
  if (!m) alFallar();
  return m;
}
