'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Idioma } from '@/lib/idioma/rutas';
import { CORREO, enlaceWhatsApp, ir } from '@/sitio/direcciones';
import { Boton, Icono } from '@/sitio/piezas/basicas';
import type { NombreIcono } from '@/sitio/piezas/trazos';
import { QRS } from '@/sitio/qr';
import { comun } from '@/sitio/textos/comun';
import { cotizar } from '@/sitio/textos/cotizar';

type Cual = keyof typeof QRS;
const ICONOS: Record<Cual, NombreIcono> = { wa: 'chat', tarjeta: 'user', web: 'globe' };

/** Los módulos del código, sin los tres ojos (que se dibujan aparte). */
function modulos({ n, d }: { n: number; d: string }) {
  let bits = BigInt(0);
  for (const c of d) bits = bits * BigInt(36) + BigInt(parseInt(c, 36));
  const t = bits.toString(2).slice(1);
  const ojo = (x: number, y: number) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  const lista: [number, number][] = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (t[y * n + x] === '1' && !ojo(x, y)) lista.push([x, y]);
  return lista;
}

function CodigoQR({ cual, titulo }: { cual: Cual; titulo: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const q = QRS[cual];
  const lista = useMemo(() => modulos(q), [q]);

  // se arma desde el centro cuando cambia y cada vez que la tarjeta entra
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const armar = () =>
      svg.current?.querySelectorAll('rect').forEach((r) => {
        const lejos = Math.hypot(+r.getAttribute('x')! - q.n / 2, +r.getAttribute('y')! - q.n / 2);
        r.animate([{ transform: 'scale(0)' }, { transform: 'none' }], {
          duration: 420,
          delay: lejos * 11,
          easing: 'cubic-bezier(.3,1.5,.5,1)',
          fill: 'backwards',
        });
      });
    armar();
    const raiz = document.querySelector('.vx');
    raiz?.addEventListener('vx:vias', armar);
    return () => raiz?.removeEventListener('vx:vias', armar);
  }, [q]);

  return (
    <svg ref={svg} className="cod" role="img" aria-label={`QR: ${titulo}`} viewBox={`0 0 ${q.n} ${q.n}`}>
      {lista.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x + 0.03} y={y + 0.03} width=".94" height=".94" rx=".3" fill="#0c1a3a" />
      ))}
      {[
        [0, 0],
        [q.n - 7, 0],
        [0, q.n - 7],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x + 0.5} y={y + 0.5} width="6" height="6" rx="1.7" fill="none" stroke="#0c1a3a" />
          <rect x={x + 2} y={y + 2} width="3" height="3" rx=".9" fill="#1b5fe8" />
        </g>
      ))}
    </svg>
  );
}

export function Vias({ idioma }: { idioma: Idioma }) {
  const t = cotizar[idioma];
  const [cual, setCual] = useState<Cual>('wa');
  const [copia, setCopia] = useState(t.cb);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(CORREO);
      setCopia(t.cc);
    } catch {
      setCopia(CORREO);
    }
    setTimeout(() => setCopia(t.cb), 1800);
  };

  return (
    <div className="vias">
      <div className="via">
        <span className="ico">
          <Icono n="chat" />
        </span>
        <b className="n">{comun[idioma].pie.f}</b>
        <p>{t.wp}</p>
        <Boton href={enlaceWhatsApp(t.wam)} fuera>
          {t.wb}
        </Boton>
      </div>
      <div className="via">
        <span className="ico">
          <Icono n="mail" />
        </span>
        <b className="n">{CORREO}</b>
        <p>{t.cp}</p>
        <button className="bt v2 copia" type="button" onClick={copiar}>
          <span aria-live="polite">{copia}</span>
          <b className="fl">
            <Icono n="copy" />
          </b>
        </button>
      </div>
      <div className="via qr">
        <div className="segm" role="group" aria-label="QR">
          {(Object.keys(QRS) as Cual[]).map((k) => (
            <button key={k} type="button" aria-pressed={k === cual} onClick={() => setCual(k)}>
              <Icono n={ICONOS[k]} />
              {t.q[k]}
            </button>
          ))}
        </div>
        <CodigoQR cual={cual} titulo={t.q[cual]} />
        <p className="qp">{t.qp[cual]}</p>
      </div>
      <div className="via dx">
        <span className="ico grande">
          <Icono n="idea" />
        </span>
        <div>
          <b className="n">{t.dg}</b>
          <p>{t.dp}</p>
        </div>
        <Boton href={ir(idioma)('/diagnostico?origen=sitio')} suave>
          {t.db}
        </Boton>
      </div>
    </div>
  );
}
