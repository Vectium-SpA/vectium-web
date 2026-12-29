import type { Idioma } from '@/lib/idioma/rutas';
import type { Escena } from '../Animacion';
import { crearPelicula, lerp, mez, S, type Terna } from '../pelicula';
import { encender } from '../tres';
import { ESCENA } from './cotizar.glsl.js';

/** Cotizar. La figura de metal toma la forma de lo que la persona elige. */
const FIGURAS = 8;

export function iniciar(raiz: HTMLElement, idioma: Idioma): Escena {
  const p = crearPelicula({
    raiz,
    ingles: idioma === 'en',
    tinte: 0.34,
    noche: ['#06080d', '#1b2a48', '#e8f0ff', '#8fb4ff'],
    dia: ['#a9bfe0', '#eaf1fb', '#ffffff', '#2a63d8'],
    borde: ['#06080d', '#c3d2ea'],
    alTramo: (i) => i === 1 && raiz.dispatchEvent(new Event('vx:vias')),
  });
  const motor = encender({ raiz, signal: p.signal, escena: ESCENA });
  const pes = p.mov ? 1 : 0;
  const color = new Float32Array(12);

  let antes = 0;
  let ahora = 0;
  let mor = 1;
  let onda = 1;
  let sola = true; // sin elegir nada, la figura muestra en qué se puede convertir
  let ocio = 0;
  let encuadre: Terna | null = null;
  const forma = (f: number) => {
    if (f === ahora) return;
    if (mor > 0.5) antes = ahora;
    ahora = f;
    mor = 0;
    onda = 0;
    p.ensuciar();
  };
  raiz.addEventListener(
    'vx:figura',
    (e) => {
      const f = (e as CustomEvent<number | null>).detail;
      sola = f === null;
      forma(f ?? 0);
    },
    { signal: p.signal },
  );

  p.rodar((z) => {
    if (!motor) return;
    z.col.forEach((c, i) => color.set(c, i * 3));
    const { fo: f, movil: mv } = z;
    mor = Math.min(1, mor + (pes ? z.dt / 1.15 : 1));
    onda = Math.min(1, onda + z.dt / 2.4);
    ocio = sola && pes ? ocio + z.dt : 0;
    if (ocio > 3.4) {
      ocio = 0;
      forma((ahora + 1) % FIGURAS);
    }
    const meta = [mv ? 0 : z.asp * 0.52 * (1 - f), mv ? 0.82 : lerp(0.02, 0.62, f), mv ? 0.22 : lerp(0.92, 0.4, f)];
    encuadre = encuadre && pes ? mez(encuadre, meta, 0.08) : meta;
    const dibujo = motor.pintar(
      {
        uC: color,
        uRo: [z.mx * 0.4 + Math.sin(f) * 0.5, 0.14 - z.my * 0.12, 4.9],
        uTa: [0, -0.12, 0],
        uPos: [encuadre[0], encuadre[1]],
        uZ: encuadre[2],
        uTi: z.t,
        uDia: z.dia,
        uMor: S(0, 1, mor),
        uA: antes,
        uB: ahora,
        uOnda: onda < 1 ? onda : 0,
      },
      p.paneles,
      { dia: z.dia, vidrio: 1, tinte: mez([0.045, 0.065, 0.115], [0.93, 0.96, 1], z.dia), borde: z.borde },
    );
    if (!dibujo) p.ensuciar(5);
  });

  return {
    irA: p.irA,
    destruir() {
      p.destruir();
      motor?.destruir();
    },
  };
}
