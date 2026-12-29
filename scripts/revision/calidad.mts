/**
 * Prueba de `src/sitio/motor/calidad.ts` con equipos simulados: `node scripts/revision/calidad.mts`.
 * El costo de un cuadro crece con los puntos dibujados; el teléfono muestra cuadros en múltiplos de su refresco.
 */
import { crearCalidad } from '../../src/sitio/motor/calidad.ts';

let azar = 7;
const ruido = () => ((azar = (azar * 16807) % 2147483647) / 2147483647);

interface Equipo { nombre: string; refresco: number; costo: (d: number, t: number) => number; base: number; maxima: number; espera: (r: Resultado) => boolean; tiron?: boolean }
interface Resultado { final: number; perdidos: number; cambios: number; tarde: number }

function correr(e: Equipo): Resultado {
  const q = crearCalidad(e.base, e.maxima);
  let perdidos = 0, cambios = 0, tarde = 0;
  const N = 60 * 60;
  for (let i = 0; i < N; i++) {
    const trabajo = e.costo(q.densidad, i / 60) * (0.94 + 0.12 * ruido()) + (e.tiron && i < 130 ? 25 : 0);
    const dt = Math.max(1, Math.ceil(trabajo / e.refresco)) * e.refresco;
    if (dt > e.refresco * 1.5) { perdidos++; if (i > N / 2) tarde++; }
    if (q.cuadro(dt)) cambios++;
  }
  return { final: q.densidad, perdidos, cambios, tarde };
}

const equipos: Equipo[] = [
  { nombre: 'celular rápido, 60 Hz', refresco: 16.7, base: 2, maxima: 3, costo: (d) => 1.4 * d * d, espera: (r) => r.final === 3 && r.perdidos === 0 },
  { nombre: 'celular justo, 60 Hz', refresco: 16.7, base: 2, maxima: 3, costo: (d) => 3.6 * d * d, espera: (r) => r.final >= 2 && r.final < 2.4 && r.tarde === 0 },
  { nombre: 'celular lento, 60 Hz', refresco: 16.7, base: 2, maxima: 3, costo: (d) => 9 * d * d, espera: (r) => r.final < 1.5 && r.tarde < 60 },
  { nombre: 'tirón al cargar y después va bien', refresco: 16.7, base: 2, maxima: 3, tiron: true, costo: (d) => 1.4 * d * d, espera: (r) => r.final === 3 },
  { nombre: 'escena pesada cada 10 s', refresco: 16.7, base: 2, maxima: 3, costo: (d, t) => (t % 20 < 10 ? 1.4 : 3.4) * d * d, espera: (r) => r.final >= 1.9 && r.cambios < 16 && r.tarde < 60 },
  { nombre: 'pantalla de 120 Hz', refresco: 8.35, base: 1.1, maxima: 2, costo: (d) => 3.4 * d * d, espera: (r) => r.final >= 1.1 && r.final < 1.6 && r.tarde === 0 },
  { nombre: 'ahorro de batería, 30 cuadros', refresco: 33.3, base: 2, maxima: 3, costo: (d) => 1.4 * d * d, espera: (r) => r.final === 2 },
];
let mal = 0;
for (const e of equipos) {
  const r = correr(e), ok = e.espera(r);
  if (!ok) mal++;
  console.log(`${ok ? 'bien' : 'MAL '} ${e.nombre}: densidad ${r.final.toFixed(2)} (base ${e.base}), ${r.perdidos} cuadros perdidos en 60 s, ${r.tarde} en la segunda mitad, ${r.cambios} cambios`);
}
process.exit(mal ? 1 : 0);
