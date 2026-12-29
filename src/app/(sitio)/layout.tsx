import { Anybody, Archivo } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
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

export default function SitioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Marco clase={`${anybody.variable} ${archivo.variable}`}>{children}</Marco>
      {/* Estadísticas de visitas sin cookies ni datos personales. Solo el sitio, no Farmateca. */}
      <Analytics />
    </>
  );
}
