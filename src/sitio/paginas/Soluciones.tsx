import type { Idioma } from '@/lib/idioma/rutas';
import { ir } from '@/sitio/direcciones';
import { Animacion } from '@/sitio/motor/Animacion';
import { Boton, Dibujo, Icono, Titular } from '@/sitio/piezas/basicas';
import { Pelicula, type Tramo } from '@/sitio/piezas/Pelicula';
import { TechProvider } from '@/sitio/piezas/TechProvider';
import type { NombreIcono } from '@/sitio/piezas/trazos';
import { comun } from '@/sitio/textos/comun';
import { fuertes } from '@/sitio/textos/fuertes';
import { soluciones } from '@/sitio/textos/soluciones';
import '@/sitio/estilos/paneles.css';
import '@/sitio/estilos/soluciones.css';

type Funcion = keyof typeof fuertes.es;

/** Las 15 funciones del globo, con su ícono. */
const FUNCIONES: [Funcion, NombreIcono][] = [
  ['cierre', 'coin'],
  ['agenda', 'calendar'],
  ['codigos', 'tag'],
  ['cotizacion', 'file-text'],
  ['mesaqr', 'qr'],
  ['reparto', 'truck'],
  ['turnos', 'users'],
  ['avisos', 'bell'],
  ['sinred', 'wifi'],
  ['pagos', 'card'],
  ['clave', 'shield'],
  ['impresora', 'print'],
  ['marca', 'star'],
  ['guia', 'graduation'],
  ['contrato', 'edit'],
];
const CONEXIONES = ['Google Workspace', 'WhatsApp', 'Excel', 'SII en XML', 'Mercado Pago', 'QR'];

export function PaginaSoluciones({ idioma }: { idioma: Idioma }) {
  const t = soluciones[idioma];
  const f = fuertes[idioma];
  const c = comun[idioma];
  const a = ir(idioma);

  const capa = (id: Funcion) => (
    <>
      <div>
        <Titular t={f[id][0]} p={f[id][1]} />
      </div>
      <div className="vid">
        <Dibujo id={id} />
      </div>
    </>
  );

  const tramos: Tramo[] = [
    {
      id: 'inicio',
      clase: 'hero',
      vh: 90,
      contenido: (
        <>
          <Titular h1 {...t.hero} />
          <div className="fila">
            <Boton href={a('/cotizar')}>{c.menu.cta}</Boton>
          </div>
        </>
      ),
    },
    { id: 'problema', clase: 'solo', vh: 150, contenido: <Titular {...t.prob} /> },
    { id: 'giro', clase: 'solo', vh: 140, contenido: <Titular {...t.giro} /> },
    { id: 'capas', clase: 'lam', vh: 140, contenido: capa('compras') },
    { id: 'stock', clase: 'lam', contenido: capa('stock') },
    { id: 'reportes', clase: 'lam', contenido: capa('reportes') },
    { id: 'equipo', clase: 'lam', contenido: capa('vivo') },
    { id: 'web', clase: 'lam', contenido: capa('web') },
    {
      id: 'todo',
      clase: 'v ancha',
      vh: 200,
      contenido: (
        <div className="globo">
          <div>
            <Titular {...t.todo} />
            <div className="esf">
              {FUNCIONES.map(([id, icono]) => (
                <button key={id} type="button" data-k={id} aria-label={f[id][0]} aria-pressed={id === 'cierre'}>
                  <Icono n={icono} />
                </button>
              ))}
              {CONEXIONES.map((x) => (
                <span key={x} className="tx">
                  {x}
                </span>
              ))}
            </div>
          </div>
          <ul className="deta">
            {FUNCIONES.map(([id], i) => (
              <li key={id} data-funcion={id} className={i ? '' : 'act'}>
                <Dibujo id={id} />
                <b>{f[id][0]}</b>
                <p>{f[id][1]}</p>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    { id: 'tech-provider', clase: 'ancha tp', vh: 250, contenido: <TechProvider idioma={idioma} /> },
    {
      id: 'cierre',
      clase: 'solo fin',
      vh: 130,
      contenido: (
        <>
          <Titular {...t.fin} />
          <div className="fila centrada">
            <Boton href={a('/cotizar')}>{c.menu.cta}</Boton>
            <Boton href={a('/clientes')} suave icono="store">
              {t.ver}
            </Boton>
          </div>
        </>
      ),
    },
  ];

  return (
    <>
      <div className="aire" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="mesa" aria-hidden="true">
        <div className="pila" />
        <div className="sueltas">
          {t.sueltas.map((x) => (
            <div key={x} className="sue" data-nombre={x} />
          ))}
        </div>
      </div>
      <div className="tp-mesa" aria-hidden="true" />
      <Pelicula tramos={tramos} idioma={idioma} />
      <Animacion pagina="soluciones" idioma={idioma} />
    </>
  );
}
