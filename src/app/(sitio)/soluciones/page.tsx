import { metadatosEs } from '@/lib/idioma/metadatos';
import { PaginaSoluciones } from '@/sitio/paginas/Soluciones';

export const metadata = metadatosEs(
  '/soluciones',
  'Soluciones',
  'Tomamos lo que hoy tienes repartido (cuaderno, planilla, WhatsApp, boletas) y lo convertimos en un solo sistema a tu medida: compras, stock, reportes, equipo y página web.',
);

export default function Page() {
  return <PaginaSoluciones idioma="es" />;
}
