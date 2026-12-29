import type { Metadata } from 'next';
import { alternativas } from '@/lib/idioma/metadatos';
import { PaginaClientes } from '@/sitio/paginas/Clientes';

export const metadata: Metadata = {
  title: 'Clientes',
  description:
    'Tres negocios, tres mundos: Kiuw, Mercado Huerto y Jardín y Yoyo’s Pizza. Entra a cada uno y mira su web, su sistema y su marca.',
  alternates: alternativas('/clientes'),
};

export default function Page() {
  return <PaginaClientes idioma="es" />;
}
