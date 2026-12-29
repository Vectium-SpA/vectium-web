import { metadatosEn } from '@/lib/idioma/metadatos';
import { PaginaCotizar } from '@/sitio/paginas/Cotizar';

export const metadata = metadatosEn(
  '/cotizar',
  'Get a quote',
  'Tap what you need (till, orders, stock, invoices, website, WhatsApp, reports) and leave your WhatsApp or email. A person answers.',
);

export default function Page() {
  return <PaginaCotizar idioma="en" />;
}
