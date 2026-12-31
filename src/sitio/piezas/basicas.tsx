import { Fragment, type CSSProperties, type ReactNode } from 'react';
import Link from 'next/link';
import { TRAZOS, type NombreIcono } from './trazos';

/** Piezas que salen escritas en el HTML del servidor. El movimiento se suma después, en `motor/`. */

export function Icono({ n }: { n: NombreIcono }) {
  return <svg className="vi" viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: TRAZOS[n] }} />;
}

export function Isotipo() {
  return (
    <svg viewBox="175 272 906 666" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M628.4 276.5L1078.2 926L632.9 926L628.4 932.5L623.9 926L178.6 926ZM628.4 408L562.6 503L694.2 503ZM491.6 590L765.2 590L628.4 787.6ZM448.7 673L340 830L470 830L536.5 926L623.9 926ZM808.1 673L916.8 830L786.8 830L720.3 926L632.9 926Z"
      />
    </svg>
  );
}

/** Un título que entra palabra por palabra. El espacio va fuera del recorte para que no se peguen. */
export function Palabras({ children, desde = 0 }: { children: string; desde?: number }) {
  return children.split(' ').map((p, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="pal" style={{ '--i': i + desde } as CSSProperties}>
        <span>{p}</span>
      </span>
    </Fragment>
  ));
}

export function Titular({ t, p, h1 = false }: { t: string; p?: string; h1?: boolean }) {
  const H = h1 ? 'h1' : 'h2';
  return (
    <>
      <H>
        <Palabras>{t}</Palabras>
      </H>
      {p && <p className="p">{p}</p>}
    </>
  );
}

interface PropsBoton {
  href: string;
  children: ReactNode;
  icono?: NombreIcono;
  suave?: boolean;
  /** Abre en otra pestaña. */
  fuera?: boolean;
}

export function Boton({ href, children, icono = 'arrow-right', suave = false, fuera = false }: PropsBoton) {
  const clase = `bt ${suave ? 'v2' : 'lleno'}`;
  const dentro = (
    <>
      <span>{children}</span>
      <b className="fl">
        <Icono n={icono} />
      </b>
    </>
  );
  if (fuera)
    return (
      <a className={clase} href={href} target="_blank" rel="noopener">
        {dentro}
      </a>
    );
  return (
    <Link className={clase} href={href}>
      {dentro}
    </Link>
  );
}

/** Hueco donde el motor pone el dibujo animado (`motor/fuertes.js`). */
export function Dibujo({ id }: { id: string }) {
  return <div className="fuerte" data-fz={id} aria-hidden="true" />;
}
