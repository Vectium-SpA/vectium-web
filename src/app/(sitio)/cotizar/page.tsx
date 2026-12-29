import { metadatosEs } from '@/lib/idioma/metadatos';
import { PaginaCotizar } from '@/sitio/paginas/Cotizar';

export const metadata = metadatosEs(
  '/cotizar',
  'Cotiza tu proyecto',
  'Toca lo que necesitas (caja, pedidos, stock, facturas, página web, WhatsApp, reportes) y deja tu WhatsApp o correo. Te responde una persona.',
);

export default function Page() {
  return <PaginaCotizar idioma="es" />;
}
