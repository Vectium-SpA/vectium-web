import type { Idioma } from '@/lib/idioma/rutas';
import { MUNDOS, ORDEN, type Mundo } from '@/sitio/mundos';
import { abrirRecorrido } from '@/sitio/paneles/abrir';
import type { Escena } from '../Animacion';
import { equipo } from '../paneles.js';
import { crearPelicula, css, hex, mez, S, todos, type Terna } from '../pelicula';

/**
 * Clientes. Se elige uno y la página entra a su mundo. Lo público es su web real, grabada; el
 * panel lleva sus colores, con datos de ejemplo.
 */

/** Un equipo dibujado por `paneles.js`. */
interface Equipo extends HTMLElement {
  foto(src: string): void;
  video(src: string, foto: string): HTMLVideoElement;
  anda(): void;
  copia(): void;
  apagar(): void;
}

const NOCHE = ['#07090d', '#16264a', '#5f6f8c', '#c9d6ea'];
const DIA = ['#d3deef', '#8fb0ea', '#ffffff', '#6f95d8'];
const ACENTO = ['#8fbcff', '#0b4fc4'];
/** Segundos que se muestra cada web en la portada: se reproduce una a la vez. */
const TURNO = 5;
/** Segundos por pestaña en la tablet, y cuánto espera si la persona eligió una. */
const PESTANA = 3.4;
const ELEGIDA = 12;

const reproduce = (v: HTMLVideoElement | null, si: boolean) => {
  if (!v) return;
  if (si && v.paused) v.play().catch(() => {});
  else if (!si && !v.paused) v.pause();
};
const esMundo = (id: string): id is Mundo => (ORDEN as readonly string[]).includes(id);

export function iniciar(raiz: HTMLElement, idioma: Idioma): Escena {
  let actual: Mundo = ORDEN[0];

  const p = crearPelicula({
    raiz,
    ingles: idioma === 'en',
    noche: NOCHE,
    dia: DIA,
    // enlaces directos: /clientes#yoyos entra a ese cliente
    ancla: (id, suave) => {
      if (!esMundo(id)) return false;
      elegir(id);
      p.ir(1, suave);
      return true;
    },
  });
  const pes = p.mov ? 1 : 0;

  // ---- los tres equipos ----
  const mesa = raiz.querySelector<HTMLElement>('.mesa')!;
  const equipos = (
    [
      ['mac', 'inicio'],
      ['pad', 'cajaPad'],
      ['tel', 'pedido'],
    ] as const
  ).map(([tipo, vista]) => {
    const caja = document.createElement('div');
    caja.className = 'eqw';
    caja.innerHTML = '<i class="brillo"></i>';
    const eq = equipo(tipo, vista, actual) as unknown as Equipo;
    caja.append(eq);
    return { caja, eq, ancho: 0, video: null as HTMLVideoElement | null };
  });
  // las hojas de las guías y lo que imprime, en abanico
  const abanico = document.createElement('div');
  abanico.className = 'abanico';
  mesa.replaceChildren(...equipos.map((x) => x.caja), abanico);
  const [computador, tablet, celular] = equipos;
  const cargarVideos = () => {
    computador.video = computador.eq.video(`/sitio/video/web-${actual}.mp4`, `/sitio/img/web-${actual}.webp`);
    celular.video = celular.eq.video(`/sitio/video/cel-${actual}.mp4`, `/sitio/img/cel-${actual}.webp`);
  };
  cargarVideos();

  // ---- la tablet pasa por las pestañas del panel; tocar una la muestra, y tocar la tablet abre el recorrido ----
  const pestanas = todos<HTMLButtonElement>('[data-vista]', raiz);
  const deMundo = (k: Mundo) => pestanas.filter((b) => b.closest<HTMLElement>('[data-mundo]')?.dataset.mundo === k);
  let vista = 0;
  let espera = PESTANA;
  const mostrar = (i: number, cuanto = PESTANA) => {
    const l = deMundo(actual);
    vista = i % l.length;
    espera = cuanto;
    l.forEach((b, j) => b.setAttribute('aria-pressed', String(j === vista)));
    tablet.eq.foto(l[vista].dataset.src!);
  };
  pestanas.forEach((b) => b.addEventListener('click', () => mostrar(deMundo(actual).indexOf(b), ELEGIDA), { signal: p.signal }));
  tablet.caja.classList.add('toca');
  tablet.caja.addEventListener(
    'click',
    () => abrirRecorrido({ mundo: actual, en: deMundo(actual)[vista].dataset.vista }),
    { signal: p.signal },
  );
  abanico.addEventListener('click', () => abrirRecorrido({ mundo: actual, en: 'guia' }), { signal: p.signal });
  const cargarHojas = () => {
    const srcs = raiz.querySelector<HTMLElement>(`[data-mundo="${actual}"] [data-hojas]`)?.dataset.hojas?.split('|') ?? [];
    abanico.replaceChildren(
      ...srcs.map((src) => {
        const n = new Image();
        n.src = src;
        n.alt = '';
        return n;
      }),
    );
  };

  const mundos = todos('[data-mundo]', raiz);
  const cambiador = raiz.querySelector<HTMLElement>('.camb')!;
  const botones = todos('[data-c]', cambiador);

  function elegir(k: Mundo) {
    if (k === actual) return;
    actual = k;
    cargarVideos();
    mostrar(0);
    if (abanico.childElementCount) cargarHojas();
    mundos.forEach((m) => m.classList.toggle('act', m.dataset.mundo === k));
    botones.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.c === k)));
    p.reentrar();
  }

  botones.forEach((b) =>
    b.addEventListener(
      'click',
      () => {
        elegir(b.dataset.c as Mundo);
        history.replaceState(history.state, '', `#${actual}`);
      },
      { signal: p.signal },
    ),
  );

  // ---- portada: una web a la vez; la que se mira manda. En el celular queda la foto ----
  const puertas = todos<HTMLAnchorElement>('.port', raiz);
  const videos = puertas.map((x) => x.querySelector('video')!);
  let mirada = -1;
  let turno = 0;
  puertas.forEach((x, i) => {
    x.addEventListener('pointerenter', () => (mirada = i), { signal: p.signal });
    x.addEventListener('pointerleave', () => (mirada = -1), { signal: p.signal });
    x.addEventListener('focus', () => (mirada = i), { signal: p.signal });
    x.addEventListener('blur', () => (mirada = -1), { signal: p.signal });
    x.addEventListener(
      'click',
      () => {
        if (p.mov)
          x.animate([{ transform: 'none' }, { transform: 'scale(1.05)' }, { transform: 'none' }], {
            duration: 500,
            easing: 'cubic-bezier(.2,.8,.2,1)',
          });
      },
      { signal: p.signal },
    );
  });
  const verPortada = (dt: number, activa: boolean) => {
    turno = (turno + dt / TURNO) % videos.length;
    const toca = mirada >= 0 ? mirada : Math.floor(turno);
    videos.forEach((v, i) => {
      const si = activa && i === toca;
      if (si && !v.src) v.src = v.dataset.src!;
      reproduce(v, si);
    });
  };

  const colores = Object.fromEntries(
    ORDEN.map((k) => [k, { noche: MUNDOS[k].noche.map(hex), dia: MUNDOS[k].dia.map(hex), ac: MUNDOS[k].ac.map(hex) }]),
  ) as Record<Mundo, { noche: Terna[]; dia: Terna[]; ac: Terna[] }>;
  const acento = ACENTO.map(hex);
  const aire = todos('.aire i', raiz);
  let col: Terna[] | null = null;
  let ac: Terna | null = null;
  let firma = '';

  p.rodar((z) => {
    const { fo: f, movil: mv } = z;
    const W = innerWidth;
    const H = innerHeight;
    const luz = z.dia > 0.5 ? 1 : 0;
    const dentro = S(0.25, 0.8, f) * (1 - S(5.3, 5.85, f));
    const h = colores[actual];
    const meta = h.noche.map((c, i) => mez(z.col[i], mez(c, h.dia[i], z.dia), dentro));
    const metaAc = mez(acento[luz], h.ac[luz], dentro);
    const k = pes ? 1 - Math.exp(-z.dt * 4) : 1;
    col = col ? col.map((c, i) => mez(c, meta[i], k)) : meta;
    ac = ac ? mez(ac, metaAc, k) : metaAc;
    const nueva = col.map(css).join() + css(ac);
    if (nueva !== firma) {
      firma = nueva;
      col.forEach((c, i) => raiz.style.setProperty('--c' + i, css(c)));
      raiz.style.setProperty('--ac', css(ac));
      p.pintarBarras(col[0]);
    }
    raiz.style.setProperty('--vx-gi', (z.mx * 26 + f * 14).toFixed(1) + 'deg');
    aire.forEach((n, i) => {
      n.style.transform = `translate3d(${(Math.sin(f * 0.8 + i * 2) * 4).toFixed(2)}%,${(Math.cos(f * 0.6 + i) * 3).toFixed(2)}%,0)`;
    });
    cambiador.classList.toggle('ve', f > 0.72 && f < 5.45);
    verPortada(z.dt, f < 0.6 && p.mov && !mv);

    // la web en el computador, el sistema en la tablet y la web en el celular:
    // cada uno llega desde el fondo y se va hacia quien mira
    const presencia = [
      S(0.45, 0.95, f) * (1 - S(1.3, 1.7, f)),
      S(1.45, 1.95, f) * (1 - S(2.3, 2.7, f)),
      S(2.45, 2.95, f) * (1 - S(3.25, 3.6, f)),
    ];
    // ancho, x, y (en pantallas) y giro
    const lugar = mv
      ? [
          [Math.min(W * 0.98, H * 0.56), 0, -0.2, 0],
          [Math.min(W * 0.94, H * 0.5), 0, -0.2, 0],
          [Math.min(W * 0.45, H * 0.215), 0, -0.185, 0],
        ]
      : [
          [Math.min(W * 0.53, H * 0.94), 0.17, -0.02, -0.1],
          [Math.min(W * 0.52, H * 0.9), -0.19, -0.02, 0.12],
          [Math.min(W * 0.25, H * 0.345), 0.14, -0.012, -0.16],
        ];
    // las hojas entran después del celular
    const qh = S(3.45, 3.95, f) * (1 - S(4.25, 4.6, f));
    if (f > 2.6 && !abanico.childElementCount) cargarHojas();
    abanico.style.visibility = qh > 0.004 ? 'visible' : 'hidden';
    if (qh > 0.004) {
      const hojas = [...abanico.children] as HTMLImageElement[];
      // las hojas pueden venir paradas o acostadas: el abanico entero cabe siempre en su lado
      const forma = Math.max(0.7, ...hojas.map((n) => (n.naturalWidth || 7) / (n.naturalHeight || 10)));
      const abierto = forma > 1 ? 0.3 : mv ? 0.34 : 0.46;
      const alto = Math.min(H * (mv ? 0.34 : 0.56), (W * (mv ? 0.98 : 0.52)) / (forma + 2 * abierto + 0.15));
      abanico.style.height = alto + 'px';
      abanico.style.opacity = S(0, 0.8, qh).toFixed(3);
      abanico.style.transform = `translate3d(${((mv ? 0 : 0.18) * W).toFixed(1)}px,${((mv ? -0.17 : -0.02) * H).toFixed(1)}px,${((1 - qh) * (f > 4.1 ? 380 : -900)).toFixed(1)}px) rotateY(${(z.mx * 5 - 6).toFixed(2)}deg)`;
      hojas.forEach((n, i) => {
        const k = i - 1;
        const abre = S(0.2, 1, qh);
        n.style.transform = `translate(-50%, -50%) translate3d(${(k * abre * alto * abierto).toFixed(1)}px,${(Math.abs(k) * abre * alto * 0.05 + pes * Math.sin(z.t * 0.8 + i) * 5).toFixed(1)}px,${i === 1 ? 60 : 0}px) rotate(${(k * abre * 8).toFixed(2)}deg)`;
      });
    }
    equipos.forEach((n, i) => {
      const [ancho, x, y, gira] = lugar[i];
      const q = presencia[i];
      const seVe = q > 0.004;
      const { style } = n.caja;
      if (n.ancho !== ancho) {
        n.ancho = ancho;
        style.width = ancho + 'px';
        style.fontSize = ancho / 46 + 'px';
      }
      style.visibility = seVe ? 'visible' : 'hidden';
      reproduce(n.video, seVe && p.mov && q > 0.3);
      if (!seVe) return;
      const sale = f > i + 1.1;
      const flota = pes * Math.sin(z.t * 0.7 + i * 1.6) * 7;
      style.transform = `translate3d(${(x * W - ancho / 2).toFixed(1)}px,${(y * H - n.caja.offsetHeight / 2 + flota).toFixed(1)}px,${((1 - q) * (sale ? 380 : -900)).toFixed(1)}px) rotateY(${((gira + (1 - q) * gira * 4) * 57.3 + z.mx * 5).toFixed(2)}deg) rotateX(${(z.my * -3).toFixed(2)}deg)`;
      style.opacity = S(0, 0.8, q).toFixed(3);
      if (i === 1 && p.mov && f > 1.7 && (espera -= z.dt) < 0) mostrar(vista + 1);
      if (n.video && !n.video.paused) n.eq.copia();
    });
  });

  mostrar(0);

  return {
    irA: p.irA,
    destruir() {
      p.destruir();
      equipos.forEach((x) => {
        x.video?.pause();
        x.eq.apagar();
      });
      videos.forEach((v) => v.pause());
      mesa.replaceChildren();
      cambiador.classList.remove('ve');
      ['--c0', '--c1', '--c2', '--c3', '--ac', '--vx-gi'].forEach((v) => raiz.style.removeProperty(v));
    },
  };
}
