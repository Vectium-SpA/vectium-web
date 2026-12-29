import type { Metadata } from 'next';
import { alternativas } from '@/lib/idioma/metadatos';
import { PaginaInicio } from '@/sitio/paginas/Inicio';

export const metadata: Metadata = { alternates: alternativas('/') };

export default function Page() {
  return <PaginaInicio idioma="es" />;
}
