import type { Idioma } from '@/lib/idioma/rutas';
import { techProvider } from '@/sitio/textos/techProvider';
import { Palabras } from './basicas';
import '@/sitio/estilos/tech-provider.css';

/** Vectium como Tech Provider. El texto es cerrado: leer `textos/techProvider.ts` antes de tocarlo. */
export function TechProvider({ idioma }: { idioma: Idioma }) {
  const t = techProvider[idioma];
  return (
    <>
      <h2>
        <Palabras>{t.t[0]}</Palabras>{' '}
        <span className="tp-metal">
          <Palabras desde={t.t[0].split(' ').length}>{t.t[1]}</Palabras>
        </span>
      </h2>
      <p className="tp-declara">{t.declara}</p>
      <p className="tp-hace">{t.hace}</p>
      <div className="tp-pie">
        <p>{t.marcas}</p>
        <b>{t.sitio}</b>
      </div>
    </>
  );
}
