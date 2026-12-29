'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { equivalente, type Idioma } from '@/lib/idioma/rutas';
import { ir } from '@/sitio/direcciones';
import { Icono, Isotipo } from '@/sitio/piezas/basicas';
import { comun } from '@/sitio/textos/comun';

export const PAGINAS = [
  ['/', 'home', 'ini'],
  ['/soluciones', 'layers', 'sol'],
  ['/clientes', 'store', 'cli'],
] as const;

const TEXTOS = {
  es: { menu: 'Menú', tema: 'Cambiar entre día y noche', lectura: 'Leer la página sin animación', inicio: 'Vectium, inicio' },
  en: { menu: 'Menu', tema: 'Switch between day and night', lectura: 'Read the page without animation', inicio: 'Vectium, home' },
};

interface Props {
  idioma: Idioma;
  pathname: string;
  animada: boolean;
}

export function Barra({ idioma, pathname, animada }: Props) {
  const { menu } = comun[idioma];
  const t = TEXTOS[idioma];
  const a = ir(idioma);
  const { resolvedTheme, setTheme } = useTheme();
  const [abierta, setAbierta] = useState(false);

  // el menú del celular se cierra con cualquier toque fuera de su botón, o con Escape
  useEffect(() => {
    if (!abierta) return;
    const cerrar = () => setAbierta(false);
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && cerrar();
    document.addEventListener('click', cerrar);
    document.addEventListener('keydown', tecla);
    return () => {
      document.removeEventListener('click', cerrar);
      document.removeEventListener('keydown', tecla);
    };
  }, [abierta]);

  const otro = idioma === 'es' ? 'en' : 'es';
  const activa = (href: string) => (pathname === a(href) ? 'page' : undefined);

  return (
    <header className={`cab${abierta ? ' abre' : ''}`}>
      {animada && (
        <button
          type="button"
          className="salta"
          onClick={() => document.querySelector('.vx')?.dispatchEvent(new Event('vx:lectura'))}
        >
          {t.lectura}
        </button>
      )}
      <Link className="logo" href={a('/')} aria-label={t.inicio}>
        <Isotipo />
        <span>VECTIUM</span>
      </Link>
      <nav aria-label={t.menu} id="menu-sitio">
        {PAGINAS.map(([href, icono, clave]) => (
          <Link key={href} href={a(href)} aria-current={activa(href)}>
            <Icono n={icono} />
            {menu[clave]}
          </Link>
        ))}
      </nav>
      <button
        type="button"
        className="mini mas"
        aria-label={t.menu}
        aria-expanded={abierta}
        aria-controls="menu-sitio"
        onClick={() => setAbierta(!abierta)}
      >
        <Icono n="menu" />
      </button>
      {/* Es un enlace y no un botón: cada idioma tiene su dirección. Se queda en el mismo punto de la página. */}
      <Link
        className="mini"
        href={equivalente(pathname)}
        hrefLang={otro}
        lang={otro}
        scroll={false}
        prefetch={false}
        data-sin-paso=""
        aria-label={otro === 'en' ? 'View the site in English' : 'Ver el sitio en español'}
      >
        {otro.toUpperCase()}
      </Link>
      {/* Van los dos íconos y el CSS muestra el que toca: en el servidor no se sabe el tema. */}
      <button
        type="button"
        className="mini tema"
        aria-label={t.tema}
        onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
      >
        <Icono n="sun" />
        <Icono n="moon" />
      </button>
      <Link className="bt lleno cta" href={a('/cotizar')} aria-current={activa('/cotizar')} aria-label={menu.cta}>
        <span className="l">{menu.cta}</span>
        <span className="c">{menu.ctc}</span>
        <b className="fl">
          <Icono n="arrow-right" />
        </b>
      </Link>
    </header>
  );
}
