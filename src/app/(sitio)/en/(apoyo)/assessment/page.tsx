import Pagina from "@/app/(sitio)/diagnostico/page";
import { ProveedorDiagnosticoIngles } from "@/lib/idioma/en/Proveedores";
import { metadatosEn } from "@/lib/idioma/metadatos";

export const metadata = metadatosEn(
  "/diagnostico",
  "Business assessment",
  "Answer a few questions about your business and find out what could help you sell more and organize your management. It takes 5 to 8 minutes and is free."
);

export default function Page() {
  return (
    <ProveedorDiagnosticoIngles>
      <Pagina />
    </ProveedorDiagnosticoIngles>
  );
}
