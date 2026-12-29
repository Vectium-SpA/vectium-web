import { metadatosEs } from '@/lib/idioma/metadatos';
import { PaginaInicio } from '@/sitio/paginas/Inicio';

export const metadata = metadatosEs(
  '/',
  'Software a la medida de tu negocio',
  'Nada genérico: software hecho en Chile para manejar tu negocio completo desde cualquier pantalla. Ventas, stock, facturas, equipo y página web.',
);

export default function Page() {
  return <PaginaInicio idioma="es" />;
}
