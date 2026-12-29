import type { Idioma } from '@/lib/idioma/rutas';
import { Animacion } from '@/sitio/motor/Animacion';
import { Titular } from '@/sitio/piezas/basicas';
import { Pelicula } from '@/sitio/piezas/Pelicula';
import { cotizar } from '@/sitio/textos/cotizar';
import { Formulario } from './cotizar/Formulario';
import { Vias } from './cotizar/Vias';
import '@/sitio/estilos/cotizar.css';

export function PaginaCotizar({ idioma }: { idioma: Idioma }) {
  const t = cotizar[idioma];
  return (
    <>
      <div className="fondo-fijo" aria-hidden="true" />
      <canvas className="lienzo" aria-hidden="true" />
      <Pelicula
        idioma={idioma}
        tramos={[
          { id: 'inicio', clase: 'v pide', vh: 120, contenido: <Formulario idioma={idioma} /> },
          {
            id: 'vias',
            clase: 'v ancha fin',
            vh: 130,
            contenido: (
              <>
                <Titular t={t.v} p={t.vp} />
                <Vias idioma={idioma} />
              </>
            ),
          },
        ]}
      />
      <Animacion pagina="cotizar" idioma={idioma} />
    </>
  );
}
