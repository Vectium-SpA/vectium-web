'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type TouchEvent } from 'react';
import { MUNDOS, type Mundo } from '../mundos';
import { Icono } from '../piezas/basicas';
import { EVENTO, type Pedido } from './abrir';
import type { Vista } from './tipos';

export interface TextosRecorrido {
  cerrar: string;
  antes: string;
  despues: string;
  ampliar: string;
  achicar: string;
  de: string;
  ejemplo: string;
  secciones: string;
}

interface Props {
  vistas: Record<Mundo, Vista[]>;
  textos: TextosRecorrido;
}

/**
 * El panel de cada cliente por dentro: todas sus pestañas, lo que imprime y las guías con que se
 * enseña. Se abre encima de la página. En el computador, la lista va al costado; en el celular,
 * arriba, y la pantalla se amplía con un toque.
 */
export function Recorrido({ vistas, textos: t }: Props) {
  const caja = useRef<HTMLDialogElement>(null);
  const lista = useRef<HTMLDivElement>(null);
  const marco = useRef<HTMLDivElement>(null);
  const toque = useRef<[number, number] | null>(null);
  const [mundo, setMundo] = useState<Mundo | null>(null);
  const [i, setI] = useState(0);
  const [grande, setGrande] = useState(false);

  const todas = mundo ? vistas[mundo] : [];
  const v = todas[i];

  const ir = useCallback(
    (n: number) => {
      setGrande(false);
      setI((n + todas.length) % Math.max(1, todas.length));
    },
    [todas.length],
  );

  useEffect(() => {
    const abrir = (e: Event) => {
      const { mundo: m, en } = (e as CustomEvent<Pedido>).detail;
      const n = vistas[m].findIndex((x) => x.id === en || x.forma === en);
      setMundo(m);
      setI(Math.max(0, n));
      setGrande(false);
      if (!caja.current?.open) caja.current?.showModal();
      document.documentElement.style.overflow = 'hidden';
    };
    window.addEventListener(EVENTO, abrir);
    return () => {
      window.removeEventListener(EVENTO, abrir);
      document.documentElement.style.overflow = '';
    };
  }, [vistas]);

  // la opción elegida siempre queda a la vista en la lista, y se adelanta la imagen que sigue
  useEffect(() => {
    if (!mundo) return;
    const l = lista.current;
    const b = l?.querySelector<HTMLElement>('[aria-current]');
    if (l && b)
      l.scrollTo({
        left: b.offsetLeft - (l.clientWidth - b.offsetWidth) / 2,
        top: b.offsetTop - (l.clientHeight - b.offsetHeight) / 2,
        behavior: 'smooth',
      });
    const sigue = vistas[mundo][(i + 1) % vistas[mundo].length];
    if (sigue) new Image().src = sigue.src;
  }, [mundo, i, vistas]);

  const alAmpliar = (e: MouseEvent) => {
    const m = marco.current;
    if (!m) return;
    const r = m.getBoundingClientRect();
    const [x, y] = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
    setGrande(!grande);
    // después de crecer, queda centrado donde se tocó
    requestAnimationFrame(() => {
      if (!grande) m.scrollTo({ left: x * m.scrollWidth - r.width / 2, top: y * m.scrollHeight - r.height / 2 });
    });
  };
  const alSoltar = (e: TouchEvent) => {
    const p = toque.current;
    toque.current = null;
    if (!p || grande) return;
    const dx = e.changedTouches[0].clientX - p[0];
    const dy = e.changedTouches[0].clientY - p[1];
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) ir(i + (dx < 0 ? 1 : -1));
  };

  return (
    <dialog
      ref={caja}
      className="recorrido"
      aria-label={mundo ? MUNDOS[mundo].n : undefined}
      style={mundo ? ({ '--k': MUNDOS[mundo].k } as CSSProperties) : undefined}
      onClose={() => {
        document.documentElement.style.overflow = '';
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') ir(i + 1);
        if (e.key === 'ArrowLeft') ir(i - 1);
      }}
    >
      {mundo && v && (
        <>
          <div className="rc-cab">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/sitio/img/iso-${mundo}.webp`} alt="" width={44} height={44} />
            <div>
              <b>{MUNDOS[mundo].n}</b>
              <span>{t.ejemplo}</span>
            </div>
            <button type="button" className="rc-x" aria-label={t.cerrar} onClick={() => caja.current?.close()}>
              <Icono n="cerrar" />
            </button>
          </div>

          <div ref={lista} className="rc-lista" role="navigation" aria-label={t.secciones}>
            {todas.map((x, n) => (
              <div key={x.id} className="rc-item">
                {(n === 0 || todas[n - 1].grupo !== x.grupo) && <small>{x.grupo}</small>}
                <button type="button" aria-current={n === i || undefined} onClick={() => ir(n)}>
                  {x.t}
                </button>
              </div>
            ))}
          </div>

          <div className="rc-vista">
            <div
              ref={marco}
              className={`rc-marco ${v.forma}${grande ? ' grande' : ''}`}
              onClick={alAmpliar}
              onTouchStart={(e) => (toque.current = [e.touches[0].clientX, e.touches[0].clientY])}
              onTouchEnd={alSoltar}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={v.id} src={v.src} width={v.ancho} height={v.alto} alt={`${v.t}: ${v.p}`} />
            </div>
            <button type="button" className="rc-lupa" onClick={() => setGrande(!grande)}>
              {grande ? t.achicar : t.ampliar}
            </button>
          </div>

          <div className="rc-texto" aria-live="polite">
            <div>
              <h2>{v.t}</h2>
              <p>{v.p}</p>
            </div>
            <ul>
              {v.v.map((x) => (
                <li key={x}>
                  <Icono n="check" />
                  {x}
                </li>
              ))}
            </ul>
            <div className="rc-paso">
              <button type="button" aria-label={t.antes} onClick={() => ir(i - 1)}>
                <Icono n="arrow-right" />
              </button>
              <span>
                {i + 1} {t.de} {todas.length}
              </span>
              <button type="button" aria-label={t.despues} onClick={() => ir(i + 1)}>
                <Icono n="arrow-right" />
              </button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
