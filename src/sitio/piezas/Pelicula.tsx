import type { ReactNode } from 'react';
import { comun } from '@/sitio/textos/comun';
import type { Idioma } from '@/lib/idioma/rutas';

export interface Tramo {
  id: string;
  clase: string;
  /** Alto de scroll que ocupa, en pantallas. */
  vh?: number;
  contenido: ReactNode;
}

/**
 * Las tarjetas de una página y el espacio de scroll de cada una. Todo el texto va en el HTML.
 * Con el motor encendido quedan fijas y entran y salen con el scroll; sin JavaScript se leen
 * una debajo de otra (`[data-lectura]` en `estilos/propio.css`).
 */
export function Pelicula({ tramos, idioma, baja = false }: { tramos: Tramo[]; idioma: Idioma; baja?: boolean }) {
  return (
    <>
      <div className="escenario">
        {tramos.map((t, i) => (
          <section key={t.id} id={t.id} className={`carta ${t.clase}${i ? '' : ' on viva entra'}`} suppressHydrationWarning>
            {t.contenido}
          </section>
        ))}
        {baja && <div className="baja">{comun[idioma].baja}</div>}
      </div>
      <div className="espacios" aria-hidden="true">
        {tramos.map((t) => (
          <div key={t.id} className="espacio" data-tramo={t.id} style={{ height: `${t.vh ?? 135}lvh` }} />
        ))}
      </div>
    </>
  );
}
