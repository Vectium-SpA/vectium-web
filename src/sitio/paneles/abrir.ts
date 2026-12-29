import type { Mundo } from '../mundos';

/** Abre el recorrido de un cliente en una lámina (o en la primera de una forma, como `guia`). */
export interface Pedido {
  mundo: Mundo;
  en?: string;
}

export const EVENTO = 'vx:recorrido';
export const abrirRecorrido = (pedido: Pedido) => window.dispatchEvent(new CustomEvent(EVENTO, { detail: pedido }));
