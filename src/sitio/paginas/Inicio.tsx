import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Idioma } from '@/lib/idioma/rutas';
import { enlaceWhatsApp, ir } from '@/sitio/direcciones';
import { TITULO_EQUIPOS } from '@/sitio/equipos';
import { Animacion } from '@/sitio/motor/Animacion';
import { Boton, Dibujo, Icono, Palabras, Titular } from '@/sitio/piezas/basicas';
import { Pelicula, type Tramo } from '@/sitio/piezas/Pelicula';
import type { NombreIcono } from '@/sitio/piezas/trazos';
import { comun } from '@/sitio/textos/comun';
import { fuertes } from '@/sitio/textos/fuertes';
import { inicio } from '@/sitio/textos/inicio';
import '@/sitio/estilos/inicio.css';

const CAPAS: NombreIcono[] = ['database', 'package', 'coin', 'chat', 'globe', 'chart-bar'];
const CASOS = ['/clientes#kiuw', '/clientes#mhj', '/clientes#yoyos', '/farmateca'];

export function PaginaInicio({ idioma }: { idioma: Idioma }) {
  const t = inicio[idioma];
  const c = comun[idioma];
  const a = ir(idioma);

  const funcion = (id: keyof typeof fuertes.es) => (
    <>
      <Dibujo id={id} />
      <Titular t={fuertes[idioma][id][0]} p={fuertes[idioma][id][1]} />
    </>
  );

  const tramos: Tramo[] = [
    {
      id: 'inicio',
      clase: 'hero',
      vh: 95,
      contenido: (
        <>
          <Titular h1 {...t.hero} />
          <div className="fila">
            <Boton href={a('/cotizar')}>{c.menu.cta}</Boton>
            <Boton href={a('/soluciones')} suave icono="layers">
              {c.menu.ver}
            </Boton>
          </div>
        </>
      ),
    },
    { id: 'problema', clase: 'v', vh: 120, contenido: <Titular {...t.prob} /> },
    { id: 'panel', clase: 'titular', vh: 175, contenido: <Titular {...t.panel} /> },
    { id: 'facturas', clase: 'v', contenido: funcion('escaneo') },
    { id: 'utilidad', clase: 'v', contenido: funcion('utilidad') },
    { id: 'roles', clase: 'v', contenido: funcion('roles') },
    { id: 'equipos', clase: 'titular', vh: 170, contenido: <Titular t={TITULO_EQUIPOS[idioma]} p={t.equipos.p} /> },
    { id: 'whatsapp', clase: 'v', contenido: funcion('chat') },
    {
      id: 'clientes',
      clase: 'v baja-c',
      vh: 330,
      contenido: (
        <div className="ga">
          <div>
            <h2>
              <Palabras>{t.cli.t}</Palabras>
            </h2>
            <p>{t.cli.p}</p>
            {/* un solo botón a la vista: el del cliente que está en pantalla */}
            <div className="entradas">
              {t.casos.map((x, i) => (
                <span key={x.n} data-entrada={i} className={i ? '' : 'on'}>
                  <Boton href={a(CASOS[i])}>
                    {t.cli.entrar} {x.n}
                  </Boton>
                </span>
              ))}
            </div>
          </div>
          {t.casos.map((x, i) => (
            <Link key={x.n} href={a(CASOS[i])} data-g={i}>
              <b>{x.n}</b>
              <span>{x.r}</span>
              <Icono n="arrow-right" />
            </Link>
          ))}
        </div>
      ),
    },
    {
      id: 'todo',
      clase: 'v ancha puerta',
      vh: 170,
      contenido: (
        <>
          <div className="pu2">
            <div>
              <Titular t={t.puerta.t} p={t.puerta.p} />
              <div className="fila">
                <Boton href={a('/soluciones')}>{t.puerta.b}</Boton>
              </div>
            </div>
            <Link className="mini3" href={a('/soluciones')} aria-hidden="true" tabIndex={-1}>
              {CAPAS.map((n, i) => (
                <span key={n} style={{ '--n': i } as CSSProperties}>
                  <Icono n={n} />
                </span>
              ))}
            </Link>
          </div>
          <div className="marq">
            <div>
              {[0, 1].map((vuelta) =>
                t.tecnologias.map((x) => (
                  <span key={x + vuelta} aria-hidden={vuelta === 1 || undefined}>
                    {x}
                  </span>
                )),
              )}
            </div>
          </div>
        </>
      ),
    },
    {
      id: 'nosotros',
      clase: 'v',
      contenido: (
        <>
          <Titular t={t.nos.t} />
          <ol className="camino" data-paseo="">
            {t.nos.pasos.map(([icono, titulo, texto], i) => (
              <li key={titulo} className={i ? '' : 'on'}>
                <button type="button">
                  <span className="ico">
                    <Icono n={icono as NombreIcono} />
                  </span>
                  <b>{titulo}</b>
                </button>
                <div className="re">
                  <p>{texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="sellos">
            {t.nos.sellos.map(([icono, texto]) => (
              <span key={texto}>
                <Icono n={icono as NombreIcono} />
                {texto}
              </span>
            ))}
          </div>
        </>
      ),
    },
    {
      id: 'preguntas',
      clase: 'v',
      vh: 150,
      contenido: (
        <>
          <Titular t={t.faq.t} />
          <div className="faq">
            {t.faq.q.map(([pregunta, icono, dibujo, respuesta], i) => (
              <div key={pregunta} className={i ? '' : 'ab'}>
                <button type="button" aria-expanded={!i}>
                  <span className="ico">
                    <Icono n={icono as NombreIcono} />
                  </span>
                  <b>{pregunta}</b>
                  <i className="mm" />
                </button>
                <div className="re">
                  <div className="rr">
                    <p>{respuesta}</p>
                    <div className="dib" data-fz={dibujo} aria-hidden="true" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ),
    },
    {
      id: 'contacto',
      clase: 'v fin',
      vh: 120,
      contenido: (
        <>
          <Titular t={c.fincta.t} p={c.fincta.p} />
          <div className="fila">
            <Boton href={a('/cotizar')}>{c.menu.cta}</Boton>
            <Boton href={enlaceWhatsApp(c.whatsapp)} suave icono="chat" fuera>
              {c.fincta.w}
            </Boton>
          </div>
        </>
      ),
    },
  ];

  return (
    <>
      <div className="fondo-fijo" aria-hidden="true" />
      <canvas className="lienzo" aria-hidden="true" />
      <svg className="carga" viewBox="170 268 916 672" aria-hidden="true">
        <path pathLength={1} d="M628.4 276.5L1078.2 926L632.9 926L628.4 932.5L623.9 926L178.6 926Z" />
        <path pathLength={1} d="M491.6 590L765.2 590L628.4 787.6Z" />
      </svg>
      <Pelicula tramos={tramos} idioma={idioma} baja />
      {/* Las pantallas gigantes también son la puerta: el motor pone cada enlace sobre la suya. */}
      <div className="pantallas" aria-hidden="true">
        {t.casos.map((x, i) => (
          <Link key={x.n} href={a(CASOS[i])} tabIndex={-1} />
        ))}
      </div>
      <Animacion pagina="inicio" idioma={idioma} />
    </>
  );
}
