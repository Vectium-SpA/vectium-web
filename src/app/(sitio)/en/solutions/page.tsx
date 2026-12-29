import { metadatosEn } from '@/lib/idioma/metadatos';
import { PaginaSoluciones } from '@/sitio/paginas/Soluciones';

export const metadata = metadatosEn(
  '/soluciones',
  'Solutions',
  'We take what you have scattered (notebook, spreadsheet, WhatsApp, receipts) and turn it into one system made for you: purchases, stock, reports, team and website.',
);

export default function Page() {
  return <PaginaSoluciones idioma="en" />;
}
