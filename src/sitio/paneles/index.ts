import type { Idioma } from '@/lib/idioma/rutas';
import type { Mundo } from '../mundos';
import kiuw from './kiuw.json';
import mhj from './mhj.json';
import yoyos from './yoyos.json';
import type { Lamina, Vista } from './tipos';

const LAMINAS: Record<Mundo, Lamina[]> = { kiuw: kiuw as Lamina[], mhj: mhj as Lamina[], yoyos: yoyos as Lamina[] };

export const vistasDe = (mundo: Mundo, idioma: Idioma): Vista[] =>
  LAMINAS[mundo].map((l) => ({
    ...l[idioma],
    id: l.id,
    src: `/sitio/paneles/${mundo}/${l.archivo}`,
    forma: l.forma,
    ancho: l.ancho,
    alto: l.alto,
    grupo: l.grupo[idioma],
  }));
