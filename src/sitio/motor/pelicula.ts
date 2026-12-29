import { FUERTES } from './fuertes.js';

/**
 * La película: tarjetas fijas que entran y salen con el scroll. El HTML ya viene escrito del
 * servidor; aquí solo se mide, se mueve y se conectan los controles.
 *
 * `e` es la posición continua: 0,5 arriba del todo, y n - 0,5 al fondo.
 */

export type Terna = number[];

export interface Panel {
  el: HTMLElement;
  /** Opacidad, radio, desenfoque y tinte del vidrio que dibuja el motor 3D. */
  a: number;
  r: number;
  b: number;
  t: number;
}

interface Carta extends Panel {
  i: number;
  v: boolean;
  on?: boolean;
  antes?: boolean;
}

export interface Cuadro {
  e: number;
  fo: number;
  t: number;
  dt: number;
  /** 0 de noche, 1 de día, con el paso suave entre ambos. */
  dia: number;
  col: Terna[];
  mx: number;
  my: number;
  asp: number;
  movil: boolean;
  bajo: boolean;
  /** Color al que se funde el fondo arriba y abajo: el mismo con que Safari pinta sus barras. */
  borde: Terna;
}

/** Un dibujo animado creado por `fuertes.js`. */
export type NodoDibujo = HTMLElement & { _t: number };

interface Opciones {
  raiz: HTMLElement;
  ingles: boolean;
  noche: string[];
  dia: string[];
  /** Tinte del vidrio en las páginas con motor 3D. */
  tinte?: number;
  /** Color de los bordes de la pantalla, de noche y de día. Sin él se usa el primer color del fondo. */
  borde?: [string, string];
  /** Anclas propias de la página (los clientes). */
  ancla?: (id: string, suave: boolean) => boolean;
  alTramo?: (i: number) => void;
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const S = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
export const mez = (a: Terna, b: Terna, t: number) => a.map((x, i) => lerp(x, b[i], t));
export const hex = (h: string): Terna => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
export const css = (c: Terna) => `rgb(${c.map((x) => Math.round(x * 255)).join(' ')})`;
export const todos = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode) => [...r.querySelectorAll<T>(s)];

export const esDia = () => document.documentElement.dataset.theme === 'light';

export type Pelicula = ReturnType<typeof crearPelicula>;

export function crearPelicula(op: Opciones) {
  const { raiz } = op;
  const fin = new AbortController();
  const { signal } = fin;
  const mov = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cab = raiz.querySelector<HTMLElement>('.cab')!;
  const pie = raiz.querySelector<HTMLElement>('.pieg')!;
  const espacios = todos('.espacio', raiz);
  const baja = raiz.querySelector<HTMLElement>('.baja');
  const tinte = op.tinte ?? 0.16;

  const cartas: Carta[] = todos('.escenario > .carta', raiz).map((el, i) => ({
    el,
    i,
    a: 0,
    r: 0,
    b: 4.1,
    t: el.classList.contains('baja-c') ? Math.max(0.5, op.tinte ?? 0) : tinte,
    v: el.classList.contains('v'),
  }));
  const panelPie: Panel = { el: pie, a: 0, r: 0, b: 4, t: tinte };
  const paneles: Panel[] = [...cartas.filter((c) => c.v), panelPie, { el: cab, a: 1, r: 0, b: 3.6, t: tinte * 0.8 }];
  const ultima = cartas.length - 1;

  // ---- dibujos: se mueven solo cuando se ven ----
  const vivos = new Set<NodoDibujo>();
  const mira = new IntersectionObserver(
    (l) => l.forEach((x) => (x.isIntersecting ? vivos.add(x.target as NodoDibujo) : vivos.delete(x.target as NodoDibujo))),
    { rootMargin: '40px' },
  );
  const dibujar = (hueco: HTMLElement) => {
    const n = FUERTES.crear(hueco.dataset.fz, op.ingles) as unknown as NodoDibujo;
    hueco.replaceChildren(n);
    mira.observe(n);
    return n;
  };
  todos('[data-fz]', raiz).forEach(dibujar);

  // ---- preguntas y camino ----
  todos('.faq > div', raiz).forEach((caja) => {
    const boton = caja.querySelector('button')!;
    boton.addEventListener(
      'click',
      () => {
        const abrir = !caja.classList.contains('ab');
        todos('.faq > .ab', raiz).forEach((x) => {
          x.classList.remove('ab');
          x.querySelector('button')!.ariaExpanded = 'false';
        });
        if (abrir) {
          caja.classList.add('ab');
          boton.ariaExpanded = 'true';
        }
      },
      { signal },
    );
  });
  const paseos = todos('[data-paseo]', raiz).map((el) => {
    const pasos = [...el.children] as HTMLElement[];
    const p = { el, pasos, t: 0 };
    pasos.forEach((x, i) =>
      x.querySelector('button')!.addEventListener(
        'click',
        () => {
          p.t = -6;
          pasos.forEach((y, j) => y.classList.toggle('on', j === i));
        },
        { signal },
      ),
    );
    return p;
  });
  const enPantalla = (n: HTMLElement) => {
    const c = n.closest('.carta');
    return !c || c.classList.contains('viva');
  };
  const relojDibujos = (dt: number) => {
    if (!mov) return;
    for (const p of paseos) {
      if (!enPantalla(p.el)) continue;
      p.t += dt;
      if (p.t > 2.6) {
        p.t = 0;
        const i = p.pasos.findIndex((x) => x.classList.contains('on'));
        p.pasos.forEach((x, j) => x.classList.toggle('on', j === (i + 1) % p.pasos.length));
      }
    }
    vivos.forEach((n) => {
      if (!n.isConnected) vivos.delete(n);
      else if (enPantalla(n)) FUERTES.paso(n, dt);
    });
  };

  // ---- scroll ↔ tramo ----
  let altos: number[] = [];
  let total = 1;
  const medir = () => {
    // al cambiar de página los espacios salen antes de que el motor se apague
    if (!espacios[0].isConnected) return;
    altos = espacios.map((x, i) => x.offsetHeight * (i === 0 || i === espacios.length - 1 ? 0.5 : 1));
    total = document.documentElement.scrollHeight - innerHeight;
    // el vidrio usa las mismas esquinas que el borde de CSS, que cambian con la pantalla
    paneles.forEach((p) => (p.r = parseFloat(getComputedStyle(p.el).borderTopLeftRadius) || 0));
    // la última tarjeta se apoya sobre el pie, mida lo que mida
    raiz.style.setProperty('--pie-alto', pie.offsetHeight + 'px');
  };
  const suma = (h: number[]) => h.reduce((a, b) => a + b, 0);
  const aY = (e: number) => {
    const i = Math.floor(e);
    const f = e - i;
    const y = suma(altos.slice(0, i)) + (i === 0 ? (f - 0.5) * 2 * altos[0] : altos[i] * f);
    return (y / suma(altos)) * total;
  };
  const deY = (y: number) => {
    const s = suma(altos);
    let r = Math.max(0, Math.min(s, (y / Math.max(1, total)) * s));
    for (let i = 0; i < altos.length; i++) {
      if (r <= altos[i] || i === altos.length - 1) {
        const f = Math.min(1, r / altos[i]);
        return i === 0 ? 0.5 + f * 0.5 : i === altos.length - 1 ? i + f * 0.5 : i + f;
      }
      r -= altos[i];
    }
    return 0.5;
  };
  const ir = (i: number, suave = mov) => {
    medir();
    const top = i === 0 ? 0 : i === altos.length - 1 ? total : aY(i + 0.5);
    scrollTo({ top, behavior: suave ? 'smooth' : 'instant' });
  };
  const irA = (id: string, suave = mov) => {
    if (op.ancla?.(id, suave)) return true;
    const i = espacios.findIndex((x) => x.dataset.tramo === id);
    if (i >= 0) ir(i, suave);
    return i >= 0;
  };

  let cuadroId = 0;
  let sucio = 90;
  /** Pide dibujar otra vez aunque nada se mueva (con «reducir movimiento»). */
  const ensuciar = (n = 60) => (sucio = Math.max(sucio, n));
  /** Vuelve a mostrar las tarjetas: las palabras entran de nuevo. */
  const reentrar = () => {
    cartas.forEach((c) => {
      c.on = undefined;
      c.el.classList.remove('viva', 'entra');
    });
    ensuciar();
  };

  // Safari pinta la zona de la hora y la de su barra con el color de <body>: tiene que ser el del borde
  let barras = '';
  const pintarBarras = (c: Terna) => {
    const color = css(c);
    if (color === barras) return;
    barras = color;
    document.body.style.backgroundColor = color;
  };

  const rodar = (cuadro: (z: Cuadro) => void) => {
    medir();
    addEventListener('resize', () => (medir(), ensuciar()), { signal });
    const tam = new ResizeObserver(medir);
    tam.observe(document.body);
    tam.observe(pie);
    signal.addEventListener('abort', () => tam.disconnect());
    const tema = new MutationObserver(() => ensuciar(120));
    tema.observe(document.documentElement, { attributeFilter: ['data-theme'] });
    signal.addEventListener('abort', () => tema.disconnect());
    addEventListener('scroll', () => ensuciar(), { signal, passive: true });

    const noche = op.noche.map(hex);
    const deDia = op.dia.map(hex);
    const bordes = op.borde?.map(hex);
    let e = deY(scrollY);
    let dia = esDia() ? 1 : 0;
    let t = 0;
    let ant = performance.now();
    let act = -1;
    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    if (matchMedia('(hover:hover)').matches)
      addEventListener(
        'pointermove',
        (v) => {
          rx = (v.clientX / innerWidth) * 2 - 1;
          ry = (v.clientY / innerHeight) * 2 - 1;
        },
        { signal, passive: true },
      );

    const paso = (ahora: number) => {
      cuadroId = requestAnimationFrame(paso);
      if (document.hidden) {
        ant = ahora;
        return;
      }
      // la hora del primer cuadro puede ser anterior a la de partida: nunca se retrocede
      const dt = Math.min(0.05, Math.max(0, ahora - ant) / 1000);
      ant = ahora;
      if (!(total > 0)) return medir();
      const meta = deY(scrollY);
      if (!mov && sucio-- < 0) return;
      e = mov ? e + (meta - e) * (1 - Math.exp(-dt * 9)) : meta;
      if (Math.abs(meta - e) < 1e-4) e = meta;
      dia += ((esDia() ? 1 : 0) - dia) * (1 - Math.exp(-dt * 5));
      if (mov) t += dt;
      mx += (rx - mx) * 0.05;
      my += (ry - my) * 0.05;
      const col = noche.map((c, i) => mez(c, deDia[i], dia));

      for (const c of cartas) {
        const f = e - c.i;
        const borde = c.i === 0 || c.i === ultima;
        const a =
          c.i === 0 ? 1 - S(0.7, 0.86, f) : c.i === ultima ? S(0.05, 0.3, f) : S(0.1, 0.25, f) * (1 - S(0.76, 0.9, f));
        c.a = a;
        const on = a > 0.5;
        if (a > 0.003 || c.antes) {
          c.el.style.opacity = String(a);
          c.el.style.transform = `translate3d(0,${mov ? ((0.5 - f) * (borde ? 30 : 74)).toFixed(2) : 0}px,0)`;
        }
        c.antes = a > 0.003;
        if (on !== c.on) {
          c.on = on;
          c.el.classList.toggle('on', on);
          if (on) {
            c.el.classList.add('viva');
            todos<NodoDibujo>('.fz', c.el).forEach((n) => n._t > 1.2 && (n._t = 0));
          }
        }
        c.el.style.visibility = a > 0.003 ? 'visible' : 'hidden';
        if (a < 0.003) c.el.classList.remove('viva', 'entra');
      }
      const ap = S(ultima + 0.28, ultima + 0.46, e);
      panelPie.a = ap;
      pie.style.opacity = String(ap);
      pie.style.visibility = ap > 0.003 ? 'visible' : 'hidden';
      pie.style.transform = `translate3d(0,${((1 - ap) * 60).toFixed(1)}px,0)`;
      pie.classList.toggle('on', ap > 0.5);
      relojDibujos(dt);
      if (baja) baja.style.opacity = String(1 - S(0.5, 0.62, e));

      const i = Math.min(ultima, Math.floor(e));
      if (i !== act) {
        act = i;
        op.alTramo?.(i);
      }
      const borde = bordes ? mez(bordes[0], bordes[1], dia) : col[0];
      if (bordes) pintarBarras(borde);
      const x = e - 0.5;
      const fo = Math.floor(x) + S(0.24, 0.76, x - Math.floor(x));
      cuadro({
        e,
        fo,
        t,
        dt,
        dia,
        col,
        mx: mov ? mx : 0,
        my: mov ? my : 0,
        asp: innerWidth / innerHeight,
        movil: innerWidth < 761,
        bajo: innerWidth < 761 && innerHeight < 730,
        borde,
      });
    };
    cuadroId = requestAnimationFrame(paso);
  };

  const destruir = () => {
    cancelAnimationFrame(cuadroId);
    fin.abort();
    mira.disconnect();
    raiz.style.removeProperty('--pie-alto');
    document.body.style.backgroundColor = '';
    [pie, ...cartas.map((c) => c.el)].forEach((el) => el.removeAttribute('style'));
    pie.classList.remove('on');
  };

  return { raiz, mov, signal, cartas, paneles, vivos, dibujar, ir, irA, reentrar, ensuciar, rodar, pintarBarras, destruir };
}
