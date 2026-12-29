import type { NombreIcono } from '@/sitio/piezas/trazos';

/** Lo que se puede pedir, en el orden de `textos/cotizar.ts` (`o`). `figura` es la forma que toma el metal. */
export const OPCIONES: { id: string; icono: NombreIcono; figura: number }[] = [
  { id: 'caja', icono: 'coin', figura: 1 },
  { id: 'pedidos', icono: 'cart', figura: 2 },
  { id: 'stock', icono: 'package', figura: 3 },
  { id: 'facturas', icono: 'file-text', figura: 4 },
  { id: 'web', icono: 'globe', figura: 5 },
  { id: 'whatsapp', icono: 'chat', figura: 6 },
  { id: 'reportes', icono: 'chart-bar', figura: 7 },
  { id: 'otra', icono: 'spark', figura: 0 },
];

/** Avisa a la escena 3D qué figura mostrar. null = nada elegido: las va mostrando sola. */
export const pedirFigura = (figura: number | null) =>
  document.querySelector('.vx')?.dispatchEvent(new CustomEvent('vx:figura', { detail: figura }));
