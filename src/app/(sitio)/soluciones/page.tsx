import type { Metadata } from 'next';
import { alternativas } from '@/lib/idioma/metadatos';
import { PaginaSoluciones } from '@/sitio/paginas/Soluciones';

export const metadata: Metadata = {
  title: 'Soluciones',
  description:
    'Tomamos lo que hoy tienes repartido (cuaderno, planilla, WhatsApp, boletas) y lo convertimos en un solo sistema a tu medida: compras, stock, reportes, equipo y página web.',
  alternates: alternativas('/soluciones'),
};

export default function Page() {
  return <PaginaSoluciones idioma="es" />;
}
