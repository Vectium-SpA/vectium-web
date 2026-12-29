import { metadatosEn } from '@/lib/idioma/metadatos';
import { PaginaInicio } from '@/sitio/paginas/Inicio';

export const metadata = metadatosEn(
  '/',
  'Nothing generic. Built for you',
  'Custom software, made in Chile, to run your whole business from any screen: sales, stock, invoices, team and website.',
);

export default function Page() {
  return <PaginaInicio idioma="en" />;
}
