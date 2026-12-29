import { metadatosEn } from '@/lib/idioma/metadatos';
import { PaginaClientes } from '@/sitio/paginas/Clientes';

export const metadata = metadatosEn(
  '/clientes',
  'Clients',
  'Three businesses, three worlds: Kiuw, Mercado Huerto y Jardín and Yoyo’s Pizza. Step into each one and see its site, its system and its brand.',
);

export default function Page() {
  return <PaginaClientes idioma="en" />;
}
