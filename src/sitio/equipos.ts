import type { Bilingue } from './textos/tipos';

/**
 * Único lugar donde se decide cómo se nombran los equipos.
 *
 * 'marcas' es lo que muestra el borrador aprobado. 'neutro' cambia el título de Inicio a
 * «computador, tablet y celular». Es una decisión de Andrés, antes de publicar.
 *
 * La forma de los equipos (proporciones, bordes) también se toca acá: `FORMA` la leen la
 * escena 3D de Inicio y los equipos de Clientes. Lo único que no sale de este archivo es la
 * isla negra del celular, que viene grabada en `public/sitio/video/trio.mp4`.
 */
export const NOMBRES: 'marcas' | 'neutro' = 'marcas';

const TITULOS: Record<'marcas' | 'neutro', Bilingue<string>> = {
  marcas: { es: 'En el Mac, en el iPad y en el iPhone.', en: 'On the Mac, the iPad and the iPhone.' },
  neutro: { es: 'En el computador, la tablet y el celular.', en: 'On the computer, the tablet and the phone.' },
};

export const TITULO_EQUIPOS = TITULOS[NOMBRES];

/** Mitad del ancho, mitad del alto y radio de cada equipo en la escena 3D. */
export const FORMA = {
  computador: { ancho: 1.22, alto: 0.795, fondo: 0.8, radio: 0.085 },
  tablet: { ancho: 0.8, alto: 0.57, radio: 0.05 },
  celular: { ancho: 0.255, alto: 0.53, radio: 0.085 },
} as const;
