import type { Idioma } from '@/lib/idioma/rutas';
import type { Escena } from '../Animacion';
import { crear, paso } from '../paneles.js';
import { crearPelicula, css, lerp, S, todos, type NodoDibujo } from '../pelicula';
import { SUELTAS } from './sueltas.js';
import { crearSello } from './tech-provider';

/**
 * Soluciones. Seis cosas sueltas calzan en un solo equipo; después se separa por capas y cada
 * capa es una pantalla funcionando. Sin motor 3D: son transformaciones del navegador.
 */

// capas, de abajo hacia arriba (la primera es la base de metal)
const CAPAS = [null, 'web', 'equipo', 'margen', 'stock', 'facturas', 'inicio'];
const ESQUINAS = [
  [-322, -190],
  [322, -190],
  [322, 190],
  [-322, 190],
];
// dónde queda cada cosa suelta: x, y (en pantallas) y giro
const LUGAR = [
  [-0.33, 0.02, -14],
  [-0.15, 0.2, 9],
  [0.03, -0.02, -6],
  [0.2, 0.19, 12],
  [0.35, 0, -10],
  [0, 0.34, 5],
];
const LUGAR_MOVIL = [
  [-0.24, -0.24, -12],
  [0.22, -0.27, 9],
  [-0.02, -0.12, -5],
  [0.25, -0.03, 11],
  [-0.27, 0, -9],
  [0.02, 0.09, 5],
];
// por tramo: giro X, giro Z, separación entre capas, capa al frente, escala, x, y
const TRAMOS = [
  [56, -36, 17, -1, 0.92, 0, 0.29],
  [62, -34, 9, -1, 0.7, 0, 0.4],
  [56, -40, 17, -1, 0.84, 0, 0.25],
  [58, -42, 82, 5, 0.66, 0, 0.07],
  [58, -36, 82, 4, 0.66, 0, 0.05],
  [58, -46, 82, 3, 0.66, 0, 0.03],
  [58, -38, 82, 2, 0.66, 0, 0.02],
  [58, -44, 82, 1, 0.66, 0, 0],
  [56, -52, 40, -1, 0.5, 0, 0.5],
  [57, -34, 15, -1, 0.6, 0, 0.145],
];

const ISO =
  '<svg viewBox="175 272 906 666"><path fill-rule="evenodd" d="M628.4 276.5L1078.2 926L632.9 926L628.4 932.5L623.9 926L178.6 926ZM628.4 408L562.6 503L694.2 503ZM491.6 590L765.2 590L628.4 787.6ZM448.7 673L340 830L470 830L536.5 926L623.9 926ZM808.1 673L916.8 830L786.8 830L720.3 926L632.9 926Z"/></svg>';

interface Capa {
  el: HTMLElement;
  panel: HTMLElement | null;
  t: number;
}

const nuevo = (clase: string) => {
  const d = document.createElement('div');
  d.className = clase;
  return d;
};

export function iniciar(raiz: HTMLElement, idioma: Idioma): Escena {
  const p = crearPelicula({
    raiz,
    ingles: idioma === 'en',
    noche: ['#07090d', '#16264a', '#5f6f8c', '#c9d6ea'],
    dia: ['#d3deef', '#8fb0ea', '#ffffff', '#6f95d8'],
  });
  const pes = p.mov ? 1 : 0;

  // ---- la pila ----
  const pila = raiz.querySelector<HTMLElement>('.pila')!;
  const sombra = nuevo('sombra');
  const capas: Capa[] = CAPAS.map((vista) => {
    const el = nuevo(vista ? 'pl' : 'pl base');
    if (!vista) {
      el.innerHTML = ISO;
      return { el, panel: null, t: 0 };
    }
    const panel = crear(vista, 'base') as HTMLElement;
    paso(panel, 3.2);
    el.append(panel);
    return { el, panel, t: 0 };
  });
  const guias = ESQUINAS.map(() => nuevo('guia'));
  pila.replaceChildren(sombra, ...capas.map((c) => c.el), ...guias);

  const sueltas = todos('.sue', raiz);
  sueltas.forEach((n, i) => {
    n.innerHTML = `<svg viewBox="0 0 210 150">${SUELTAS[i]}</svg><b></b>`;
    n.lastElementChild!.textContent = n.dataset.nombre ?? '';
  });
  const aire = todos('.aire i', raiz);

  // ---- el globo de funciones ----
  const globo = raiz.querySelector<HTMLElement>('.esf')!;
  const caras = [...globo.children] as HTMLElement[];
  const puntos = caras.map((_, i) => {
    const y = 1 - (2 * (i + 0.5)) / caras.length;
    const r = Math.sqrt(1 - y * y);
    return [Math.cos(i * 2.39996) * r, y, Math.sin(i * 2.39996) * r];
  });
  const botones = todos('[data-k]', globo);
  const fichas = todos('[data-funcion]', raiz);
  let elegida = 0;
  let reloj = 0;
  const muestra = (i: number) => {
    reloj = 0;
    if (i === elegida) return;
    elegida = i;
    fichas.forEach((x, k) => x.classList.toggle('act', k === i));
    botones.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    const dibujo = fichas[i].querySelector<NodoDibujo>('.fz');
    if (dibujo) dibujo._t = 0;
    if (p.mov)
      fichas[i].animate(
        [
          { opacity: 0, transform: 'translateY(14px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' },
      );
  };
  const signal = p.signal;
  botones.forEach((b, i) =>
    b.addEventListener(
      'click',
      () => {
        muestra(i);
        reloj = -9; // lo que la persona eligió se queda más rato
      },
      { signal },
    ),
  );
  let angulo = 0;
  let vel = 0.22;
  let arrastre: [number, number] | null = null;
  globo.addEventListener('pointerdown', (e) => (arrastre = [e.clientX, angulo]), { signal });
  addEventListener(
    'pointermove',
    (e) => {
      if (!arrastre) return;
      const destino = arrastre[1] + (e.clientX - arrastre[0]) / 150;
      vel = (destino - angulo) * 8;
      angulo = destino;
      p.ensuciar(5);
    },
    { signal, passive: true },
  );
  const suelta = () => (arrastre = null);
  addEventListener('pointerup', suelta, { signal });
  addEventListener('pointercancel', suelta, { signal });

  // «tech-provider» entra entre «todo» y «cierre» con su propia escena. La de siempre se queda quieta mientras
  // pasa y sigue donde iba: por eso aquí abajo se cuentan los tramos como si ese no existiera.
  const sello = crearSello(raiz, p.mov);
  const sinSello = (v: number, desde: number) => (v < desde ? v : Math.max(desde, v - 1));

  let firma = '';
  p.rodar((z) => {
    const { movil: mv } = z;
    const f = sinSello(z.fo, 8);
    const e = sinSello(z.e, 9.05);
    const i = Math.min(TRAMOS.length - 2, Math.floor(f));
    const t = f - i;
    const a = TRAMOS[i];
    const b = TRAMOS[i + 1];
    const [giroX, giroZ, separa, , escala, x, y] = a.map((v, k) => lerp(v, b[k], t));
    const W = innerWidth;
    const H = innerHeight;

    const cols = z.col.map(css);
    if (cols.join() !== firma) {
      firma = cols.join();
      cols.forEach((c, k) => raiz.style.setProperty('--c' + k, c));
      p.pintarBarras(z.col[0]);
    }
    raiz.style.setProperty('--vb', '24px');
    raiz.style.setProperty('--vx-gi', (z.mx * 26 + f * 14).toFixed(1) + 'deg');
    aire.forEach((n, k) => {
      n.style.opacity = Math.max(0, 0.22 + 0.78 * Math.cos(f * 0.74 - k * 2.094)).toFixed(3);
      n.style.transform = `translate3d(${(Math.sin(f * 0.6 + k * 2) * 3.5).toFixed(2)}%,${(Math.cos(f * 0.5 + k) * 3).toFixed(2)}%,0)`;
    });

    const abierta = S(2.3, 3, f) * (1 - S(7.05, 7.5, f));
    const junta = S(1.5, 1.98, e);
    const enAire = S(0.62, 0.95, e) * (1 - junta);
    let X = x * W;
    let Y = y * H;
    let E = escala * Math.min(1.1, H / 900) * Math.min(1, W / 1300 + 0.08);
    if (mv) {
      const k = S(0, 1, f);
      X = -W * 0.07 * abierta;
      E = lerp(0.46, 0.37, k);
      Y = lerp(-0.2, -0.27, k) * H;
      if (f > 8.3) {
        E = 0.42;
        Y = -0.21 * H;
      }
      if (H < 730) {
        E *= 0.78;
        Y -= H * 0.03;
      }
    }

    const flota = pes * Math.sin(z.t * 0.8) * 8;
    sello(z, { x: X, y: Y + flota, escala: E, giroX: giroX - z.my * 5, giroZ: giroZ + z.mx * 7, z: -3 * separa });
    const seVe = f < 7.8 || f > 8.35;
    pila.style.visibility = seVe ? 'visible' : 'hidden';
    if (!seVe) pila.style.opacity = '0'; // al llegar de un salto las capas quedaban a medio borrar
    if (seVe) {
      pila.style.opacity = String(f > 7 && f < 8 ? 1 - S(7.35, 7.78, f) : f > 8.3 && f < 9 ? S(8.38, 8.85, f) : 1);
      const s = E.toFixed(4);
      pila.style.transform = `translate3d(${X.toFixed(1)}px,${(Y + flota).toFixed(1)}px,0) scale3d(${s},${s},${s}) rotateX(${(giroX - z.my * 5).toFixed(2)}deg) rotateZ(${(giroZ + z.mx * 7).toFixed(2)}deg)`;
      capas.forEach((c, k) => {
        const frente = Math.min(1, (a[3] === k ? 1 - t : 0) + (b[3] === k ? t : 0));
        // en el problema solo queda la base, vacía; las capas caen al calzar
        const sale = 0.55 + (6 - k) * 0.02;
        const hay = k ? 1 - S(sale, sale + 0.25, e) * (1 - S(1.62 + k * 0.045, 1.86 + k * 0.045, e)) : 1;
        const ola = pes * Math.sin(z.t * 0.9 + k * 0.7) * 2.5;
        const alto = (k - 3) * separa + ola + frente * 26 + (1 - hay) * (260 + k * 60);
        c.el.style.transform = `translate3d(${(frente * 130).toFixed(1)}px,${(frente * 96).toFixed(1)}px,${alto.toFixed(1)}px)`;
        const encima = a[3] >= 0 && b[3] >= 0 ? S(0, 1, k - lerp(a[3], b[3], t)) : 0;
        const opacidad = hay * lerp(1, lerp(lerp(0.36, 0.1, encima), 1, frente), abierta);
        c.el.style.setProperty('--fb', (52 + frente * 44).toFixed(0) + '%');
        c.el.style.opacity = opacidad.toFixed(3);
        c.el.style.visibility = opacidad < 0.01 ? 'hidden' : 'visible';
        const portada = k === 6 && abierta < 0.1 && hay > 0.5 && (f < 3 || f > 8.4);
        if (c.panel && p.mov && (frente > 0.5 || portada)) paso(c.panel, (c.t += z.dt));
      });
      sombra.style.transform = `translate3d(0,0,${(-3 * separa - 50).toFixed(1)}px)`;
      guias.forEach((g, k) => {
        const [gx, gy] = ESQUINAS[k];
        g.style.transform = `translate3d(${gx}px,${gy}px,${(-3 * separa).toFixed(1)}px) rotateX(90deg) scaleY(${(separa * 6).toFixed(1)})`;
        g.style.opacity = (S(34, 66, separa) * 0.8).toFixed(2);
      });
    }

    const hayAire = enAire > 0.002 || (e > 0.6 && e < 2.05);
    sueltas.forEach((n, k) => {
      n.style.visibility = hayAire ? 'visible' : 'hidden';
      if (!hayAire) return;
      const l = (mv ? LUGAR_MOVIL : LUGAR)[k];
      const j = S(1.44 + k * 0.035, 1.74 + k * 0.04, e);
      const en = S(0.6 + k * 0.035, 0.86 + k * 0.035, e);
      const px = lerp(l[0] * W, X, j);
      const py = lerp(l[1] * H + pes * Math.sin(z.t * 0.9 + k * 1.3) * 9, Y, j) + (1 - en) * 240;
      const gz = lerp(l[2] + pes * Math.sin(z.t * 0.7 + k) * 3, -36, j);
      n.style.transform = `translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,${(120 - j * 120).toFixed(0)}px) rotateX(${(j * 56).toFixed(1)}deg) rotateZ(${gz.toFixed(2)}deg) scale(${(lerp(1, 1.5, j) * (0.6 + 0.4 * en)).toFixed(3)})`;
      n.style.opacity = (en * (1 - S(0.72, 1, j))).toFixed(3);
      (n.lastElementChild as HTMLElement).style.opacity = String(1 - S(0, 0.2, j));
    });

    if (e > 8 && e < 9.05) {
      if (!arrastre) {
        vel += (0.22 - vel) * 0.03;
        angulo += z.dt * vel * pes;
      }
      reloj += z.dt;
      if (reloj > 5.2 && p.mov) muestra((elegida + 1) % botones.length);
      const rx = globo.clientWidth * 0.4;
      const ry = globo.clientHeight * 0.42;
      const inc = -0.25;
      caras.forEach((n, k) => {
        const [qx, qy, qz] = puntos[k];
        const gx = qx * Math.cos(angulo) + qz * Math.sin(angulo);
        const z0 = -qx * Math.sin(angulo) + qz * Math.cos(angulo);
        const gy = qy * Math.cos(inc) - z0 * Math.sin(inc);
        const zz = qy * Math.sin(inc) + z0 * Math.cos(inc);
        n.style.transform = `translate3d(${(gx * rx).toFixed(1)}px,${(gy * ry).toFixed(1)}px,0) scale(${(0.62 + 0.21 * (zz + 1)).toFixed(3)})`;
        n.style.opacity = (0.16 + 0.84 * S(-0.8, 0.7, zz)).toFixed(2);
        n.style.zIndex = String(Math.round(zz * 50) + 60);
        n.style.pointerEvents = zz > -0.1 ? 'auto' : 'none';
      });
    }
  });

  return {
    irA: p.irA,
    destruir() {
      p.destruir();
      ['--c0', '--c1', '--c2', '--c3', '--vb', '--vx-gi'].forEach((v) => raiz.style.removeProperty(v));
      pila.replaceChildren();
    },
  };
}
