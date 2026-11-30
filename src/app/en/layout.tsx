import { ProveedorIngles } from "@/lib/idioma/en/Proveedores";

/** Versión en inglés: las mismas páginas, con el diccionario puesto. */
export default function InglesLayout({ children }: { children: React.ReactNode }) {
  return <ProveedorIngles>{children}</ProveedorIngles>;
}
