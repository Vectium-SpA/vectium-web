import { metadatosEs } from '@/lib/idioma/metadatos';
import { PaginaClientes } from '@/sitio/paginas/Clientes';

export const metadata = metadatosEs(
  '/clientes',
  'Clientes',
  'Tres negocios, tres mundos: Kiuw, Mercado Huerto y Jardín y Yoyo’s Pizza. Entra a cada uno y mira su web, su sistema y su marca.',
);

export default function Page() {
  return <PaginaClientes idioma="es" />;
}
