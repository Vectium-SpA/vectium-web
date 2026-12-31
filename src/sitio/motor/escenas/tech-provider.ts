import { lerp, S, type Cuadro } from '../pelicula';

/**
 * El sello de «Vectium ya es Tech Provider»: las tres piezas del isotipo llegan por separado, calzan con un golpe de luz
 * que enciende el título, y al salir el isotipo se acuesta hasta ser la base de la pila del cierre.
 *
 * Son cuerpos de verdad hechos con el navegador: cada pieza lleva sus caras y una pared por arista, y cada pared toma su
 * luz del ángulo que tiene en ese cuadro. Sin motor 3D ni librerías.
 */

type Punto = [number, number];
interface Pose {
  x: number;
  y: number;
  escala: number;
  giroX: number;
  giroZ: number;
  z: number;
}

const TRAMO = 9;
const K = 0.5; // del dibujo del isotipo a píxeles
const FONDO = 46; // grosor del metal
const ANCHO = 450;
const ALTO = 328;

// las tres piezas, en las medidas del isotipo (`Isotipo` en piezas/basicas.tsx)
const IZQ: Punto[] = [
  [628.4, 276.5],
  [628.4, 408],
  [340, 830],
  [470, 830],
  [536.5, 926],
  [178.6, 926],
];
const PIEZAS: { borde: Punto[]; hueco?: Punto[]; viene: number[] }[] = [
  // viene: x, y (en pantallas), z, giro X, giro Y, giro Z
  { borde: IZQ, viene: [-0.62, 0.16, 520, 38, -165, -58] },
  { borde: IZQ.map(([x, y]): Punto => [1256.8 - x, y]), viene: [0.62, -0.1, 700, -30, 170, 64] },
  {
    borde: [
      [562.6, 503],
      [694.2, 503],
      [808.1, 673],
      [628.4, 932.5],
      [448.7, 673],
    ],
    hueco: [
      [491.6, 590],
      [765.2, 590],
      [628.4, 787.6],
    ],
    viene: [0.05, -0.75, -900, 230, 35, 25],
  },
];

const RAMPA = [
  [22, 30, 48],
  [74, 87, 112],
  [142, 155, 176],
  [226, 235, 248],
  [250, 252, 255],
];
const LUZ = [-0.42, -0.72, 0.55];
const metal = (l: number) => {
  const v = Math.min(0.999, Math.max(0, l)) * (RAMPA.length - 1);
  const i = Math.floor(v);
  return `rgb(${RAMPA[i].map((c, k) => Math.round(lerp(c, RAMPA[i + 1][k], v - i))).join(' ')})`;
};

const rad = Math.PI / 180;
/** Gira un vector igual que `rotateX(a) rotateY(b) rotateZ(c)`. */
const girar = ([x, y, z]: number[], [a, b, c]: number[]) => {
  let s = Math.sin(c * rad);
  let k = Math.cos(c * rad);
  [x, y] = [x * k - y * s, x * s + y * k];
  s = Math.sin(b * rad);
  k = Math.cos(b * rad);
  [x, z] = [x * k + z * s, z * k - x * s];
  s = Math.sin(a * rad);
  k = Math.cos(a * rad);
  return [x, y * k - z * s, y * s + z * k];
};
const nodo = (clase: string, en: HTMLElement) => {
  const d = document.createElement('div');
  d.className = clase;
  en.append(d);
  return d;
};
const aCaja = (l: Punto[]) => l.map(([x, y]): Punto => [(x - 178.6) * K, (y - 276.5) * K]);
const area = (l: Punto[]) => l.reduce((s, [x, y], i) => s + x * l[(i + 1) % l.length][1] - l[(i + 1) % l.length][0] * y, 0);
const trazo = (l: Punto[]) => 'M' + l.map((q) => q.map((v) => v.toFixed(2)).join(' ')).join('L') + 'Z';

export function crearSello(raiz: HTMLElement, mov: boolean) {
  const mesa = raiz.querySelector<HTMLElement>('.tp-mesa')!;
  const carta = raiz.querySelector<HTMLElement>('#tech-provider')!;
  const cab = raiz.querySelector<HTMLElement>('.cab')!;
  mesa.replaceChildren();
  carta.dataset.armado = '';

  const halo = nodo('tp-halo', mesa);
  const lienzo = document.createElement('canvas');
  mesa.append(lienzo);
  const cx = lienzo.getContext('2d')!;
  const espacio = nodo('tp-espacio', mesa);
  const cuerpo = nodo('tp-cuerpo', espacio);

  const piezas = PIEZAS.map(({ borde, hueco, viene }) => {
    const el = nodo('tp-pieza', cuerpo);
    const lados = [aCaja(borde), ...(hueco ? [aCaja(hueco)] : [])];
    // las paredes miran hacia afuera del metal: el borde en un sentido y el hueco en el otro
    lados.forEach((l, i) => area(l) > 0 === (i === 0) && l.reverse());
    const forma = `path(evenodd, "${lados.map(trazo).join('')}")`;
    const brillos: HTMLElement[] = [];
    for (const cara of ['frente', 'dorso']) {
      const c = nodo(`tp-cara ${cara}`, el);
      c.style.clipPath = forma;
      brillos.push(nodo('tp-metalico', c));
      if (cara === 'frente') nodo('tp-rayo', c);
      // canto biselado: claro donde le da la luz, oscuro donde no
      const filo = lados.flatMap((l) =>
        l.map(([x, y], i) => {
          const [u, v] = l[(i + 1) % l.length];
          const largo = Math.hypot(u - x, v - y);
          const da = ((-(v - y) * LUZ[0] + (u - x) * LUZ[1]) / largo) * 0.6 + 0.5;
          return `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${metal(da)}"/>`;
        }),
      );
      c.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 ${ANCHO} ${ALTO}">${filo.join('')}</svg>`);
    }
    const paredes = lados.flatMap((l) =>
      l.map(([x, y], i) => {
        const [u, v] = l[(i + 1) % l.length];
        const angulo = Math.atan2(v - y, u - x);
        const w = nodo('tp-pared', el);
        w.style.width = Math.hypot(u - x, v - y).toFixed(2) + 'px';
        w.style.height = FONDO + 'px';
        w.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,${FONDO / 2}px) rotateZ(${angulo.toFixed(5)}rad) rotateX(-90deg)`;
        return { w, n: [-Math.sin(angulo), Math.cos(angulo), 0], color: '' };
      }),
    );
    return { el, viene, brillos, paredes };
  });

  let W = 0;
  let H = 0;
  let dpr = 1;
  let ondas: { t: number; fuerza: number }[] = [];
  let chispas: { x: number; y: number; vx: number; vy: number; t: number; dura: number }[] = [];
  let cerrado = false;
  let golpe = 9; // segundos desde que calzó
  let pulso = 0;
  let pintado = false;

  const chocar = (esc: number, x: number, y: number) => {
    golpe = 0;
    pulso = 0;
    ondas = [0, -0.16, -0.34].map((t, i) => ({ t, fuerza: 1 - i * 0.25 }));
    // saltan de las dos uniones, donde las piezas se tocan
    chispas = Array.from({ length: W < 761 ? 34 : 70 }, (_, i) => {
      const lado = i % 2 ? 1 : -1;
      const a = Math.random();
      const fuerza = 160 + Math.random() * 520;
      const giro = -Math.PI / 2 + lado * (0.25 + Math.random() * 1.5);
      return {
        x: x + lado * lerp(33, 90, a) * esc,
        y: y + lerp(-50, 34, a) * esc,
        vx: Math.cos(giro) * fuerza * esc,
        vy: Math.sin(giro) * fuerza * esc,
        t: 0,
        dura: 0.45 + Math.random() * 0.75,
      };
    });
  };

  const dibujar = (z: Cuadro, x: number, y: number, esc: number, a: number) => {
    const hay = ondas.length > 0 || chispas.length > 0;
    if (!hay && !pintado) return;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, W, H);
    pintado = hay;
    const tono = z.dia > 0.5 ? '11 79 196' : '143 188 255';
    // ondas con la forma del isotipo
    cx.lineJoin = 'round';
    for (const o of ondas) {
      o.t += z.dt;
      if (o.t <= 0) continue;
      const p = o.t / 1.9;
      const r = esc * (1 + (1 - (1 - p) ** 3) * 2.6);
      cx.globalAlpha = Math.max(0, (1 - p) ** 2 * 0.55 * o.fuerza * a);
      cx.strokeStyle = `rgb(${tono})`;
      cx.lineWidth = 1 + (1 - p) * 2.2;
      cx.beginPath();
      cx.moveTo(x, y - 164 * r);
      cx.lineTo(x + 225 * r, y + 164 * r);
      cx.lineTo(x - 225 * r, y + 164 * r);
      cx.closePath();
      cx.stroke();
    }
    ondas = ondas.filter((o) => o.t < 1.9);
    cx.lineCap = 'round';
    for (const c of chispas) {
      c.t += z.dt;
      c.vy += 620 * esc * z.dt;
      c.vx *= 1 - 1.6 * z.dt;
      c.x += c.vx * z.dt;
      c.y += c.vy * z.dt;
      cx.globalAlpha = Math.max(0, 1 - c.t / c.dura) * a;
      cx.strokeStyle = z.dia > 0.5 ? '#0b4fc4' : c.t < 0.18 ? '#fff' : '#a9c9ff';
      cx.lineWidth = 1.6;
      cx.beginPath();
      cx.moveTo(c.x, c.y);
      cx.lineTo(c.x - c.vx * 0.028, c.y - c.vy * 0.028);
      cx.stroke();
    }
    chispas = chispas.filter((c) => c.t < c.dura);
    cx.globalAlpha = 1;
  };

  const medir = () => {
    if (W === innerWidth && H === mesa.clientHeight) return;
    W = innerWidth;
    H = mesa.clientHeight;
    dpr = Math.min(1.5, devicePixelRatio || 1);
    lienzo.width = W * dpr;
    lienzo.height = H * dpr;
  };
  const cerrar = (si: boolean) => {
    cerrado = si;
    carta.classList.toggle('cerrado', si);
    mesa.classList.toggle('cerrado', si);
  };
  medir(); // el lienzo queda pedido desde el principio: pedirlo al entrar se notaba como un tirón

  return (z: Cuadro, pila: Pose) => {
    const u = z.e - TRAMO;
    const seVe = u > -0.16 && u < 1.16;
    mesa.style.visibility = seVe ? 'visible' : 'hidden';
    if (!seVe) {
      if (cerrado) cerrar(false);
      ondas = [];
      chispas = [];
      return;
    }
    medir();

    // el isotipo ocupa lo que queda libre entre la barra y el texto, mida lo que mida
    const arriba = cab.offsetTop + cab.offsetHeight;
    const libre = carta.offsetTop - arriba;
    const grande = Math.min((libre * 0.8) / ALTO, (W * 0.74) / ANCHO, 1.3);
    const centro = arriba + libre * 0.5 - H / 2;

    const llega = mov ? S(-0.14, 0.3, u) : 1;
    const calza = llega > 0.992;
    if (calza !== cerrado) {
      cerrar(calza);
      if (calza && mov && u < 0.7) chocar(grande, W / 2, H / 2 + centro);
    }
    if (mov) golpe += z.dt;
    const rebote = cerrado && mov ? Math.exp(-golpe * 5) * Math.sin(golpe * 21) : 0;
    const sale = mov ? S(0.84, 1.07, u) : 0;
    const quieto = 1 - sale;
    const a = S(-0.14, 0, u) * (1 - (mov ? S(0.98, 1.13, u) : S(0.76, 0.9, u)));

    if (cerrado && mov && sale < 0.05) {
      pulso += z.dt;
      if (pulso > 4.2) {
        pulso = 0;
        ondas.push({ t: 0, fuerza: 0.5 });
      }
    }

    // en reposo flota y sigue al puntero; al salir toma la postura de la pila
    const giro = [
      lerp(6 - z.my * 12 + (mov ? Math.sin(z.t * 0.7) * 3 : 0) + rebote * 9, pila.giroX, sale),
      (z.mx * 22 + (mov ? Math.sin(z.t * 0.5) * 13 : -14)) * quieto + (1 - llega) * -50,
      lerp(0, pila.giroZ, sale),
    ];
    const esc = lerp(grande * (1 + rebote * 0.05), (pila.escala * 250) / ANCHO, sale);
    const y = lerp(centro, pila.y, sale) - Math.sin(sale * Math.PI) * H * 0.04;
    espacio.style.opacity = a.toFixed(3);
    cuerpo.style.transform = `translate3d(${(pila.x * sale).toFixed(1)}px,${y.toFixed(1)}px,${(pila.z * pila.escala * sale).toFixed(1)}px) scale3d(${esc.toFixed(4)},${esc.toFixed(4)},${esc.toFixed(4)}) rotateX(${giro[0].toFixed(2)}deg) rotateY(${giro[1].toFixed(2)}deg) rotateZ(${giro[2].toFixed(2)}deg)`;

    piezas.forEach((p, i) => {
      // cada una con su ritmo; la V cae al final y cierra las otras dos
      const j = mov ? S(i * 0.1, 0.8 + i * 0.1, llega) : 1;
      const r = 1 - j;
      const [vx, vy, vz, gx, gy, gz] = p.viene;
      const suyo = [gx * r, gy * r, gz * r];
      p.el.style.transform = `translate3d(${((vx * W * r) / grande).toFixed(1)}px,${((vy * H * r) / grande).toFixed(1)}px,${(vz * r).toFixed(1)}px) rotateX(${suyo[0].toFixed(2)}deg) rotateY(${suyo[1].toFixed(2)}deg) rotateZ(${suyo[2].toFixed(2)}deg)`;
      for (const w of p.paredes) {
        const n = girar(girar(w.n, suyo), giro);
        const color = metal(0.42 + 0.58 * (n[0] * LUZ[0] + n[1] * LUZ[1] + n[2] * LUZ[2]));
        if (color !== w.color) w.w.style.backgroundColor = w.color = color;
      }
      // el reflejo corre por la cara según cómo está girada
      const corre = Math.sin((giro[1] + suyo[1]) * rad * 1.4) * 22 + Math.sin((giro[0] + suyo[0]) * rad) * 14;
      for (const b of p.brillos) b.style.transform = `translate3d(${(corre - 25).toFixed(2)}%,${(corre * 0.4 - 25).toFixed(2)}%,0)`;
    });

    const luz = cerrado && mov ? Math.exp(-golpe * 2.2) : 0;
    halo.style.transform = `translate3d(0,${y.toFixed(1)}px,0) scale(${(grande * (0.8 + llega * 0.3 + luz * 0.7)).toFixed(3)})`;
    halo.style.opacity = (a * quieto * (0.35 * llega + luz * 0.65)).toFixed(3);
    if (mov) dibujar(z, W / 2, H / 2 + centro, grande, a * quieto);
  };
}
