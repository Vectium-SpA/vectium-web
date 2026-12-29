import type { Idioma } from '@/lib/idioma/rutas';
import { FORMA } from '@/sitio/equipos';
import type { Escena } from '../Animacion';
import { crearPelicula, lerp, mez, S, todos, type Terna } from '../pelicula';
import { encender } from '../tres';
import { COMUN, ESCENA, EXTRA } from './inicio.glsl.js';

/**
 * Inicio. El logo se derrite y se vuelve un computador con el panel; después la tablet, el
 * celular y una galería de pantallas gigantes sobre el agua.
 */

/** Una losa de la escena: centro, eje derecho, eje arriba, medidas, pantalla (−2 = teclado) y recorte. */
interface Losa {
  c: Terna;
  r: Terna;
  u: Terna;
  h: Terna;
  t: number;
  v: Terna;
}

const video = (nombre: string) => {
  const v = document.createElement('video');
  Object.assign(v, { muted: true, playsInline: true, preload: 'none', loop: true, src: `/sitio/video/${nombre}.mp4` });
  v.setAttribute('playsinline', '');
  v.setAttribute('muted', '');
  // Del todo transparente: con un mínimo de opacidad, Chrome toma los 30 cuadros del video como ritmo
  // de la página entera y toda la animación baja a la mitad.
  v.style.cssText = 'position:fixed;width:2px;height:2px;opacity:0;left:0;top:0;pointer-events:none';
  return v;
};

const TODO = [0, 0, 1, 1];
// recortes del video que trae los tres equipos juntos (2048 × 1536)
const DE_COMPUTADOR = [0, 0, 1280 / 2048, 800 / 1536];
const DE_TABLET = [0, 800 / 1536, 1060 / 2048, 1];
const DE_CELULAR = [1338 / 2048, 0, 1, 1];

const rotX = (v: Terna, a: number) => [
  v[0],
  v[1] * Math.cos(a) - v[2] * Math.sin(a),
  v[1] * Math.sin(a) + v[2] * Math.cos(a),
];
const rotY = (v: Terna, a: number) => [
  v[0] * Math.cos(a) + v[2] * Math.sin(a),
  v[1],
  -v[0] * Math.sin(a) + v[2] * Math.cos(a),
];
const sum = (a: Terna, b: Terna) => a.map((x, i) => x + b[i]);

/** Un computador: base y tapa que se abre con la bisagra atrás. */
function computador(pos: Terna, abierto: number, giro: number, trio: boolean): Losa[] {
  const { ancho, alto, fondo, radio } = FORMA.computador;
  const y0 = -0.985;
  const base: Losa = {
    c: sum(pos, [0, y0, 0]),
    r: rotY([1, 0, 0], giro),
    u: rotY([0, 0, -1], giro),
    h: [ancho, fondo, 0.036, radio],
    t: -2,
    v: TODO,
  };
  const inclina = lerp(-Math.PI / 2 + 0.02, 0.3, abierto);
  const u = rotX([0, 1, 0], -inclina);
  const c = sum([0, y0 + 0.036, -fondo + 0.02], u.map((x) => x * alto));
  const centro = sum(sum(pos, rotY([c[0], 0, c[2]], giro)), [0, c[1], 0]);
  const tapa: Losa = {
    c: centro,
    r: rotY([1, 0, 0], giro),
    u: rotY(u, giro),
    h: [ancho, alto, 0.022, radio],
    t: trio ? 2 : 1,
    v: trio ? DE_COMPUTADOR : TODO,
  };
  return [base, tapa];
}

const placa = (pos: Terna, giro: number, inclina: number, h: Terna, t: number, v: Terna): Losa => ({
  c: pos,
  r: rotY([1, 0, 0], giro),
  u: rotY(rotX([0, 1, 0], -inclina), giro),
  h,
  t,
  v,
});

// tramo → posición de la cámara y punto que mira
const CAMARA: [number, Terna, Terna][] = [
  [0, [-2.1, -0.5, 4.9], [0, -0.12, 0]],
  [1, [-0.4, 0.3, 6.2], [0, -0.1, 0]],
  [1.55, [1.2, 0.35, 6.0], [0, -0.35, 0]],
  [2, [0, 0.3, 4.35], [0, -0.3, -0.3]],
  [3, [1.0, 0.02, 3.45], [0.05, -0.22, -0.5]],
  [4, [-1.1, 0.1, 3.4], [-0.02, -0.2, -0.5]],
  [5, [0.5, 0.34, 3.7], [0, -0.24, -0.4]],
  [6, [0.25, 0.22, 4.9], [0.25, -0.4, 0]],
  [7, [1.0, -0.18, 3.1], [1.62, -0.46, 0.6]],
  [7.5, [1.2, -0.05, 3.4], [1.62, -0.42, 0.6]],
  [8.4, [0, 0.3, 6], [0, -0.1, 0]],
  [9, [0, -0.55, 7.4], [0, 0.1, 0]],
  [10, [-1.9, 0.1, 4.9], [0, -0.1, 0]],
  [11, [1.9, -0.62, 4.8], [0, -0.06, 0]],
  [12, [0, -0.25, 5.4], [0, -0.05, 0]],
];
const camara = (f: number): [Terna, Terna] => {
  let i = 0;
  while (i < CAMARA.length - 2 && f > CAMARA[i + 1][0]) i++;
  const a = CAMARA[i];
  const b = CAMARA[i + 1];
  const t = S(0, 1, (f - a[0]) / (b[0] - a[0]));
  return [mez(a[1], b[1], t), mez(a[2], b[2], t)];
};

/** Dónde cae un punto de la escena en la pantalla, en píxeles. Es la cuenta inversa de `rayo()` en el sombreador. */
function proyectar(q: Terna, ro: Terna, ta: Terna, [px, py, z]: Terna, alto: number): [number, number] {
  const resta = (a: Terna, b: Terna) => a.map((x, i) => x - b[i]);
  const punto = (a: Terna, b: Terna) => a.reduce((s, x, i) => s + x * b[i], 0);
  const cruz = (a: Terna, b: Terna) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const uno = (a: Terna) => a.map((x) => x / Math.hypot(...a));
  const f = uno(resta(ta, ro));
  const x = uno(cruz(f, [0, 1, 0]));
  const y = cruz(x, f);
  const v = resta(q, ro);
  const k = 2.1 / punto(v, f);
  const [ux, uy] = [punto(v, x) * k * z + px, punto(v, y) * k * z + py];
  return [(ux * alto + innerWidth) / 2, (1 - uy) * 0.5 * alto];
}

const PANTALLAS = 4;
const SEPARACION = 3.9;

export function iniciar(raiz: HTMLElement, idioma: Idioma): Escena {
  const p = crearPelicula({
    raiz,
    ingles: idioma === 'en',
    tinte: 0.3,
    noche: ['#05070c', '#172338', '#e6f0ff', '#3f8cff'],
    dia: ['#8ea6cb', '#dfeafa', '#ffffff', '#0a5fe0'],
    borde: ['#05070c', '#b3c3dd'],
  });
  const vPanel = video('mac');
  const vTrio = video('trio');
  const galeria = new Image();
  raiz.append(vPanel, vTrio);
  [vPanel, vTrio, galeria].forEach((x) =>
    ['load', 'loadeddata', 'seeked'].forEach((s) => x.addEventListener(s, () => p.ensuciar(20), { signal: p.signal })),
  );
  const motor = encender({
    raiz,
    signal: p.signal,
    escena: ESCENA,
    comun: COMUN,
    extra: EXTRA,
    texturas: { uX1: vPanel, uX2: vTrio, uX4: galeria },
  });

  // Cada video tiene tramos de 7 s: se queda dando vueltas en el que toca, y solo si se ve.
  const estado = new Map<HTMLVideoElement, { k: number; quieto: boolean }>();
  const tramo = (v: HTMLVideoElement, k: number, ve: boolean) => {
    const s = estado.get(v) ?? { k: -1, quieto: true };
    estado.set(v, s);
    s.quieto = !ve;
    if (!ve) {
      if (!v.paused) v.pause();
      return;
    }
    if (v.preload !== 'auto') {
      v.preload = 'auto';
      v.load();
    }
    if (v.readyState < 1) return;
    if (s.k !== k || v.currentTime > k * 7 + 6.93 || v.currentTime < k * 7 - 0.05) {
      s.k = k;
      v.currentTime = k * 7 + 0.02;
    }
    if (v.paused) v.play().catch(() => {});
  };
  // si el teléfono bloqueó la reproducción, parte con el primer toque
  addEventListener(
    'pointerdown',
    () => [vPanel, vTrio].forEach((v) => v.paused && estado.get(v)?.quieto === false && v.play().catch(() => {})),
    { signal: p.signal, passive: true },
  );

  const color = new Float32Array(12);
  const enlaces = todos('[data-g], [data-entrada]', raiz);
  const puertas = todos('.pantallas a', raiz);
  const lienzo = raiz.querySelector<HTMLElement>('.lienzo')!;
  const marquesina = raiz.querySelector<HTMLElement>('.marq div');
  const pes = p.mov ? 1 : 0;
  let encuadre: Terna | null = null;
  let gx = 0;
  let activa = -1;

  p.rodar((z) => {
    if (marquesina && z.e > 8.8 && z.e < 10.2)
      marquesina.style.transform = `translate3d(${-(z.t * 34) % (marquesina.scrollWidth / 2)}px,0,0)`;
    z.col.forEach((c, i) => color.set(c, i * 3));
    const { e, fo: f, movil: mv } = z;
    if (!galeria.src && e > 5) galeria.src = '/sitio/img/galeria.webp';

    const gal = e > 8 && e < 9;
    const corte = Math.max(
      S(7.86, 7.98, e) * (1 - S(8.02, 8.14, e)),
      S(8.88, 8.98, e) * (1 - S(9.02, 9.14, e)),
    );
    let [ro, ta] = camara(f);
    const losas: Losa[] = [];
    let iso = 0;
    let mor = 0;
    let ver = 1;
    let neo = 0;
    let onda = 0.15;
    const derrite = S(1.86, 2.16, e);
    const abre = S(2.12, 2.5, e);
    const apaga = Math.max(0, 1 - Math.abs(e - 1.5) * 2.2);

    if (!gal && e < 8) {
      iso = derrite < 1 ? 1 : 0;
      mor = derrite;
      neo = 1 - S(1.72, 1.92, e);
      onda = 0.12 + 1.3 * Math.sin(Math.PI * S(1.8, 2.7, e));
      ver = S(0.25, 0.8, abre);
      if (derrite > 0) {
        const trio = S(5.8, 6.3, e);
        const aleja = S(6.6, 7, e);
        const giro = lerp(0, -0.1, S(2.6, 3.2, e)) * (1 - S(3.6, 4.2, e)) + lerp(0, 0.12, S(3.7, 4.2, e)) * (1 - trio);
        losas.push(
          ...computador(
            [lerp(0, -0.62, trio) - aleja * 0.5, 0, lerp(0.25, -0.15, trio) - aleja * 1.9],
            abre,
            lerp(giro, 0.16, trio),
            e > 5.85,
          ),
        );
        if (trio > 0.001) {
          const sube = 1 - trio;
          const flota = Math.sin(z.t * 0.8) * 0.012 * pes;
          const { tablet, celular } = FORMA;
          losas.push(
            placa(
              [lerp(1.3, 1.02, trio) - aleja * 0.62, -0.44 - sube * 1.6 + flota, 0.28 - aleja * 1.25],
              -0.3,
              0.16,
              [tablet.ancho, tablet.alto, 0.02, tablet.radio],
              2,
              DE_TABLET,
            ),
            placa(
              [1.98 - 0.28 * S(6.5, 7, e), -0.5 - sube * 1.5 - flota, 0.92],
              -0.34 + 0.2 * S(6.5, 7, e),
              0.12,
              [celular.ancho, celular.alto, 0.024, celular.radio],
              2,
              DE_CELULAR,
            ),
          );
        }
      }
    } else if (gal) {
      const kk = Math.min(1, Math.max(0, (e - 8.18) / 0.62)) * (PANTALLAS - 1);
      const g = Math.floor(kk) + S(0.2, 0.8, kk - Math.floor(kk));
      gx = pes && Math.abs(g - gx) <= 2 ? gx + (g - gx) * 0.12 : g;
      const cx = gx * SEPARACION;
      for (let i = 0; i < PANTALLAS; i++) {
        const [u, v] = [(i % 2) * 0.5, Math.floor(i / 2) * 0.5];
        losas.push(
          placa([i * SEPARACION, 0.33, -0.6 - 0.25 * Math.cos(i)], -0.1 + 0.05 * i, 0, [1.62, 1.02, 0.05, 0.03], 4, [
            u + 0.001,
            v + 0.001,
            u + 0.499,
            v + 0.499,
          ]),
        );
      }
      const s = Math.sin(gx * Math.PI);
      ro = [cx + s * 0.5, 0.05, mv ? 6.4 : 4.35];
      ta = [cx - s * 0.3, mv ? -0.05 : -0.12, -0.6];
      mor = 1;
      onda = 0.1;
      const cual = Math.round(gx);
      if (cual !== activa) {
        activa = cual;
        enlaces.forEach((b) => b.classList.toggle('on', Number(b.dataset.g ?? b.dataset.entrada) === cual));
      }
    } else {
      iso = 1;
      neo = 1;
    }

    // ---- encuadre: dónde queda la escena para no tapar el texto ----
    const equipos = e > 1.95 && e < 8 && !gal;
    const titular = Math.min(1, Math.max(0, 1 - Math.abs(f - 2) * 1.6) + Math.max(0, 1 - Math.abs(f - 6) * 1.6));
    let X: number;
    let Y: number;
    let Z: number;
    if (gal) {
      X = 0;
      Y = mv ? 0.22 : 0.16;
      Z = mv ? 0.78 : 1;
    } else if (equipos) {
      X = mv ? 0 : z.asp * 0.4 * (1 - titular);
      Y = mv ? lerp(0.4, -0.1, titular) : lerp(-0.02, -0.16, titular);
      Z = mv ? lerp(0.5, f > 4 ? 0.42 : 0.46, titular) : lerp(1, 1.04, titular);
      if (mv && e > 6.6) Z = lerp(Z, 0.62, S(6.6, 7, e));
    } else {
      const h = Math.max(0, 1 - f * 1.4);
      const an = Math.max(0, 1 - Math.abs(f - 9) * 1.4);
      X = mv ? 0 : z.asp * 0.42 * (1 - an);
      Y = mv ? lerp(0.5, 0.36, h) : lerp(0.02, 0.42, an);
      Z = mv ? lerp(0.5, 0.6, h) : lerp(1.02, 0.74, an);
      if (z.bajo) {
        Y += 0.14;
        Z *= 0.72;
      }
      if (f > 11.4) {
        const k = S(11.4, 12, f);
        Y = lerp(Y, mv ? 0.66 : 0.16, k);
        Z = lerp(Z, mv ? 0.3 : 0.86, k);
      }
    }
    if (mv && f > 5 && f < 7) {
      const k = 1 - Math.abs(f - 6);
      ro[0] += 0.35 * k;
      ta[0] += 0.35 * k;
    }
    if (!gal) {
      ro[0] += (z.mx * 0.26 + Math.sin(z.t * 0.23) * 0.12) * pes;
      ro[1] += (-z.my * 0.1 + Math.sin(z.t * 0.31) * 0.03) * pes;
    }
    const meta = [X, Y, Z];
    encuadre = encuadre && pes && corte < 0.5 ? mez(encuadre, meta, 0.08) : meta;

    // cada pantalla de la galería lleva su enlace encima
    puertas.forEach((el, i) => {
      const s = losas[i];
      const ve = gal && corte < 0.4 && Math.abs(i - gx) < 1.4;
      el.classList.toggle('ve', ve);
      if (!ve) return;
      const esquinas = [-1, 1].flatMap((h) =>
        [-1, 1].map((v) =>
          proyectar(sum(s.c, s.r.map((x, k) => x * h * s.h[0] + s.u[k] * v * s.h[1])), ro, ta, encuadre!, lienzo.clientHeight),
        ),
      );
      const [xs, ys] = [esquinas.map((q) => q[0]), esquinas.map((q) => q[1])];
      const [x0, y0] = [Math.min(...xs), Math.min(...ys)];
      el.style.transform = `translate3d(${x0.toFixed(1)}px,${y0.toFixed(1)}px,0)`;
      el.style.width = (Math.max(...xs) - x0).toFixed(1) + 'px';
      el.style.height = (Math.max(...ys) - y0).toFixed(1) + 'px';
    });

    const luz = Math.max(0.02, lerp(1, 0.24, apaga) * (1 - corte * 0.98) * (equipos ? 0.95 : gal ? 0.55 : 1));
    let brillo = neo * (1 - apaga * 0.97) * (1 - corte) * (0.96 + 0.04 * Math.sin(z.t * 2.1));
    if (apaga > 0.05 && apaga < 0.6 && pes) brillo *= 0.5 + 0.5 * Math.sign(Math.sin(z.t * 31) + 0.3);
    ver *= 1 - corte;

    tramo(vPanel, e < 2.9 ? 0 : e < 3.95 ? 1 : e < 4.95 ? 2 : 3, e > 1.2 && e < 5.86);
    tramo(vTrio, e < 6.85 ? 0 : 1, e > 5.4 && e < 8);
    // sin motor 3D: la foto que corresponde al tramo
    if (raiz.dataset.fijo !== undefined) raiz.dataset.fijo = e < 1.9 || e > 7.9 ? 'logo' : e < 5.9 ? 'computador' : 'equipos';
    if (!motor) return;

    const lista = (k: 'c' | 'r' | 'u' | 'h' | 'v') => new Float32Array(losas.flatMap((s) => s[k]));
    const dibujo = motor.pintar(
      {
        uC: color,
        uRo: ro,
        uTa: ta,
        uPos: [encuadre[0], encuadre[1]],
        uZ: encuadre[2],
        uTi: z.t,
        uDia: z.dia,
        uLuz: luz,
        uNeo: brillo,
        uIso: iso,
        uMor: gal ? 1 : mor,
        uOnda: onda * pes,
        uTit: equipos ? titular : 0,
        uVer: ver,
        uSn: losas.length,
        ...(losas.length && {
          uSc: lista('c'),
          uSr: lista('r'),
          uSu: lista('u'),
          uSh: lista('h'),
          uSv: lista('v'),
          uSt: new Float32Array(losas.map((s) => s.t)),
        }),
      },
      p.paneles,
      { dia: z.dia, vidrio: 1, tinte: mez([0.05, 0.065, 0.1], [0.98, 0.985, 1], z.dia), borde: z.borde },
    );
    if (!dibujo) p.ensuciar(5);
  });

  return {
    irA: p.irA,
    destruir() {
      p.destruir();
      motor?.destruir();
      [vPanel, vTrio].forEach((v) => {
        v.pause();
        v.removeAttribute('src');
        v.remove();
      });
    },
  };
}
