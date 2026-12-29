import type { Bilingue } from '../textos/tipos';

/**
 * Una pantalla del recorrido de un cliente. Las imágenes salen de una copia de cada panel levantada
 * aparte, sin conexión a su base y con datos inventados: ninguna muestra datos del negocio.
 */
export interface Lamina {
  id: string;
  archivo: string;
  /** Pantalla de computador, de celular, algo que se imprime o una hoja de las guías de uso. */
  forma: 'pc' | 'cel' | 'papel' | 'guia';
  /** Medida real de la imagen. */
  ancho: number;
  alto: number;
  grupo: Bilingue<string>;
  es: Texto;
  en: Texto;
}

/** `t` nombre, `p` qué resuelve, `v` qué se ve o se hace ahí. */
export interface Texto {
  t: string;
  p: string;
  v: string[];
}

/** La lámina en un solo idioma, como la recibe el navegador. */
export interface Vista extends Texto {
  id: string;
  src: string;
  forma: Lamina['forma'];
  ancho: number;
  alto: number;
  grupo: string;
}
