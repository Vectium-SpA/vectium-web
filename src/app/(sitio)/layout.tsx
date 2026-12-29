import type { Metadata, Viewport } from 'next';
import { Anybody, Archivo } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SITIO } from '@/lib/idioma/rutas';
import { Marco } from '@/sitio/marco/Marco';
import '@/styles/site-motion.css';
import '@/sitio/estilos/base.css';
import '@/sitio/estilos/propio.css';

/*
 * Todo lo del sitio corporativo vive en este grupo: letras, estilos, barra y pie. Farmateca está
 * fuera, así que no los descarga. Las direcciones no cambian: `(sitio)` no aparece en la URL.
 */
const anybody = Anybody({ subsets: ['latin'], axes: ['wdth'], variable: '--font-anybody', display: 'swap' });
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });

// Sobre lo que define el layout raíz (que comparte Farmateca): el dominio final y la imagen del sitio nuevo.
export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    url: SITIO,
    siteName: 'Vectium',
    title: 'Vectium | Software a la medida de tu negocio',
    description: 'Nada genérico: software hecho en Chile para manejar tu negocio completo desde cualquier pantalla.',
    images: [{ url: '/sitio/og-es.jpg', width: 1200, height: 630, alt: 'Vectium: nada genérico, hecho para ti' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vectium | Software a la medida de tu negocio',
    description: 'Nada genérico: software hecho en Chile para manejar tu negocio completo desde cualquier pantalla.',
    images: ['/sitio/og-es.jpg'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#07090d',
};

export default function SitioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Marco clase={`${anybody.variable} ${archivo.variable}`}>{children}</Marco>
      {/* Estadísticas de visitas sin cookies ni datos personales. Solo el sitio, no Farmateca. */}
      <Analytics />
    </>
  );
}
