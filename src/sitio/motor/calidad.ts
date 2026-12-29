/**
 * Cuánta nitidez aguanta el equipo sin perder fluidez.
 *
 * La densidad es cuántos puntos dibuja la escena por cada punto de pantalla. Parte en un valor
 * prudente y sube de a un paso mientras los cuadros sigan llegando a tiempo. Si un paso hace
 * perder cuadros, vuelve atrás; si pasa dos veces, no lo intenta más. La fluidez manda siempre.
 *
 * Es lógica pura, sin navegador: la prueba está en `scripts/revision/calidad.mts`.
 */

const PASO = 1.18;
const VENTANA = 40;
/** Cuadros que no cuentan: al encender y después de cambiar de tamaño siempre hay un tirón. */
const AL_PARTIR = 30;
const AL_CAMBIAR = 6;
/** Por sobre esto (menos de 48 cuadros por segundo) se nota: hay que aliviar. */
const LENTO = 21;

export interface Calidad {
  readonly densidad: number;
  /** Se llama en cada cuadro con los milisegundos desde el anterior. true = cambió la densidad. */
  cuadro(dt: number): boolean;
}

export function crearCalidad(base: number, maxima: number, partida = base): Calidad {
  const niveles: number[] = [];
  for (let d = base; d > base * 0.34; d /= PASO) niveles.unshift(d);
  const inicial = niveles.length - 1;
  for (let d = base * PASO; d < maxima * 0.97; d *= PASO) niveles.push(d);
  if (maxima > base) niveles.push(maxima);

  let nivel = niveles.reduce((mejor, d, i) => (Math.abs(d - partida) < Math.abs(niveles[mejor] - partida) ? i : mejor), 0);
  let techo = niveles.length - 1;
  let tiempos: number[] = [];
  let saltar = AL_PARTIR;
  let buenas = 0;
  let flojas = 0;
  let probando = false;
  let antes = 0; // cómo iba el paso anterior a la prueba
  let lentaAnterior = 0;
  let sinEfecto = 0;
  let fijo = false;
  const caidas = new Map<number, number>();

  const cambiar = (a: number) => {
    const n = Math.max(0, Math.min(techo, a));
    const cambio = n !== nivel;
    nivel = n;
    saltar = AL_CAMBIAR;
    buenas = 0;
    flojas = 0;
    return cambio;
  };
  /** Este nivel hizo perder cuadros. A la segunda, deja de ser una opción. */
  const anotarCaida = () => {
    const veces = (caidas.get(nivel) ?? 0) + 1;
    caidas.set(nivel, veces);
    if (veces > 1) techo = Math.min(techo, Math.max(0, nivel - 1));
  };

  return {
    get densidad() {
      return niveles[nivel];
    },
    cuadro(dt) {
      if (fijo) return false;
      if (dt > 120) {
        tiempos = []; // la pestaña estuvo oculta
        return false;
      }
      if (saltar > 0) {
        saltar--;
        return false;
      }
      tiempos.push(dt);
      if (tiempos.length < VENTANA) return false;
      const orden = tiempos.sort((a, b) => a - b);
      const medio = orden[VENTANA >> 1];
      const malos = orden[Math.floor(VENTANA * 0.92)];
      tiempos = [];

      if (probando) {
        probando = false;
        if (medio > antes * 1.15 || malos > antes * 1.5) {
          anotarCaida();
          return cambiar(nivel - 1);
        }
      }
      if (medio > LENTO) {
        // bajar no ayudó: el sistema limita los cuadros (ahorro de batería), así que se queda en la nitidez base
        if (lentaAnterior && medio > lentaAnterior * 0.94 && ++sinEfecto > 1) {
          fijo = true;
          techo = niveles.length - 1;
          return cambiar(inicial);
        }
        lentaAnterior = medio;
        anotarCaida();
        return cambiar(nivel - 1);
      }
      lentaAnterior = 0;
      sinEfecto = 0;
      // sobre la nitidez base no se perdona ni el tirón de vez en cuando
      flojas = nivel > inicial && malos > medio * 1.4 ? flojas + 1 : 0;
      if (flojas > 1) {
        anotarCaida();
        return cambiar(nivel - 1);
      }
      buenas = medio < 17.8 && malos < medio * 1.4 ? buenas + 1 : 0;
      if (buenas > 1 && nivel < techo) {
        antes = medio;
        probando = true;
        return cambiar(nivel + 1);
      }
      return false;
    },
  };
}
