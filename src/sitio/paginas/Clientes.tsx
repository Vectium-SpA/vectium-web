import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import type { Idioma } from '@/lib/idioma/rutas';
import { ir } from '@/sitio/direcciones';
import { ORDEN, MUNDOS, type Mundo } from '@/sitio/mundos';
import { Animacion } from '@/sitio/motor/Animacion';
import { Boton, Icono, Palabras, Titular } from '@/sitio/piezas/basicas';
import { Pelicula, type Tramo } from '@/sitio/piezas/Pelicula';
import type { NombreIcono } from '@/sitio/piezas/trazos';
import { clientes } from '@/sitio/textos/clientes';
import { comun } from '@/sitio/textos/comun';
import '@/sitio/estilos/paneles.css';
import '@/sitio/estilos/clientes.css';

const img = (nombre: string) => `/sitio/img/${nombre}.webp`;

/** La misma tarjeta para los tres clientes: van las tres en el HTML y se ve la del elegido. */
function PorMundo({ children }: { children: (k: Mundo) => ReactNode }) {
  return ORDEN.map((k, i) => (
    <div key={k} className={`mundo${i ? '' : ' act'}`} data-mundo={k}>
      {children(k)}
    </div>
  ));
}

function Modulos({ nombres, iconos }: { nombres: string[]; iconos: readonly NombreIcono[] }) {
  return (
    <div className="mods">
      {nombres.map((m, i) => (
        <span key={m} style={{ '--i': i } as CSSProperties}>
          <i className="ico">
            <Icono n={iconos[i]} />
          </i>
          {m}
        </span>
      ))}
    </div>
  );
}

export function PaginaClientes({ idioma }: { idioma: Idioma }) {
  const t = clientes[idioma];
  const c = comun[idioma];
  const a = ir(idioma);

  const tramos: Tramo[] = [
    {
      id: 'inicio',
      clase: 'elige',
      vh: 100,
      contenido: (
        <>
          <h1>
            <Palabras>{t.h}</Palabras>
          </h1>
          <p className="p">{t.p}</p>
          <div className="trio">
            {ORDEN.map((k) => (
              <a key={k} href={`#${k}`} className="port" data-c={k} style={{ '--k': MUNDOS[k].k } as CSSProperties}>
                <video muted loop playsInline preload="none" poster={img(`web-${k}`)} data-src={`/sitio/video/web-${k}.mp4`} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(`iso-${k}`)} alt="" width={78} height={78} />
                <div>
                  <b>{MUNDOS[k].n}</b>
                  <span>{t.mundos[k].r}</span>
                  <i className="fl">
                    <Icono n="arrow-right" />
                  </i>
                </div>
              </a>
            ))}
          </div>
        </>
      ),
    },
    {
      id: 'web',
      clase: 'ficha',
      vh: 150,
      contenido: (
        <PorMundo>
          {(k) => (
            <>
              <div className="cl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(`iso-${k}`)} alt="" width={66} height={66} />
                <div>
                  <b>{MUNDOS[k].n}</b>
                  <span>{t.mundos[k].r}</span>
                </div>
              </div>
              <Titular t={t.mundos[k].w[0]} p={t.mundos[k].w[1]} />
              <span className="estado">{t.mundos[k].e}</span>
            </>
          )}
        </PorMundo>
      ),
    },
    {
      id: 'sistema',
      clase: 'ficha dere',
      vh: 150,
      contenido: (
        <PorMundo>
          {(k) => (
            <>
              <Titular t={t.mundos[k].s[0]} p={t.mundos[k].s[1]} />
              <Modulos nombres={t.mundos[k].m} iconos={MUNDOS[k].ic} />
              <p className="nota">{t.ej}</p>
            </>
          )}
        </PorMundo>
      ),
    },
    {
      id: 'celular',
      clase: 'ficha',
      vh: 150,
      contenido: (
        <PorMundo>
          {(k) => (
            <>
              <Titular t={t.mundos[k].c[0]} p={t.mundos[k].c[1]} />
              <Modulos nombres={t.mundos[k].p} iconos={MUNDOS[k].pi} />
            </>
          )}
        </PorMundo>
      ),
    },
    {
      id: 'marca',
      clase: 'v ancha marca2',
      vh: 150,
      contenido: (
        <PorMundo>
          {(k) => (
            <div className="marc" style={{ '--lb': MUNDOS[k].lb, '--gl': MUNDOS[k].gl } as CSSProperties}>
              <div className="lam2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(`logo-${k}`)} alt={MUNDOS[k].n} loading="lazy" />
              </div>
              <div>
                <Titular t={t.mundos[k].b[0]} p={t.mundos[k].b[1]} />
                <div className="cols">
                  {MUNDOS[k].cols.map((x, i) => (
                    <i key={x} style={{ background: x, '--i': i } as CSSProperties} />
                  ))}
                </div>
                <div className="isos">
                  {[92, 54, 30].map((w) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={w} src={img(`iso-${k}`)} alt="" loading="lazy" style={{ '--w': `${w}px` } as CSSProperties} />
                  ))}
                  <span>{t.iso}</span>
                </div>
              </div>
            </div>
          )}
        </PorMundo>
      ),
    },
    {
      id: 'cierre',
      clase: 'solo fin',
      vh: 120,
      contenido: (
        <>
          <Titular t={t.f[0]} p={t.f[1]} />
          <div className="fila centrada">
            <Boton href={a('/cotizar')}>{c.menu.cta}</Boton>
            <Boton href={a('/soluciones')} suave icono="layers">
              {t.otra}
            </Boton>
          </div>
          <p className="propio">
            {t.pr}
            <Link href="/farmateca">Farmateca</Link>.
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <div className="aire" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="mesa" aria-hidden="true" />
      <Pelicula tramos={tramos} idioma={idioma} />
      <div className="camb v" role="group" aria-label={t.p}>
        {ORDEN.map((k, i) => (
          <button key={k} type="button" data-c={k} aria-pressed={!i}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(`iso-${k}`)} alt="" width={44} height={44} />
            <span>{MUNDOS[k].n}</span>
          </button>
        ))}
      </div>
      <Animacion pagina="clientes" idioma={idioma} />
    </>
  );
}
