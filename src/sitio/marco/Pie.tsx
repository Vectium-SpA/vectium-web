import Link from 'next/link';
import type { Idioma } from '@/lib/idioma/rutas';
import { CORREO, ir } from '@/sitio/direcciones';
import { Isotipo } from '@/sitio/piezas/basicas';
import { comun } from '@/sitio/textos/comun';
import { PAGINAS } from './Barra';

/** El pie. En las cuatro páginas animadas lo hace aparecer el motor; en las demás va al final del texto. */
export function Pie({ idioma, animada }: { idioma: Idioma; animada: boolean }) {
  const { menu, pie } = comun[idioma];
  const a = ir(idioma);
  return (
    <footer className={`pieg${animada ? '' : ' quieto'}`}>
      <div className="pa">
        <Link className="logo" href={a('/')} aria-label="Vectium">
          <Isotipo />
          <span>VECTIUM</span>
        </Link>
        <p>{pie.s}</p>
      </div>
      <nav aria-label="Vectium">
        {PAGINAS.map(([href, , clave]) => (
          <Link key={href} href={a(href)}>
            {menu[clave]}
          </Link>
        ))}
      </nav>
      <nav aria-label={pie.l.join(', ')}>
        <Link href={a('/privacidad')}>{pie.l[0]}</Link>
        <Link href={a('/terminos')}>{pie.l[1]}</Link>
        <Link href={a('/#nosotros')}>{menu.nos}</Link>
      </nav>
      <div className="pd">
        <b>
          <a href="tel:+56992841001">{pie.f}</a>
        </b>
        <a href={`mailto:${CORREO}`}>{pie.c}</a>
        <span>{pie.d}</span>
        <span>{pie.d2}</span>
      </div>
    </footer>
  );
}
