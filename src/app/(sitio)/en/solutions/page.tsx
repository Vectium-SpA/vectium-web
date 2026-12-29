import Pagina from "@/app/soluciones/page";
import { metadatosEn } from "@/lib/idioma/metadatos";

export const metadata = metadatosEn(
  "/soluciones",
  "Solutions",
  "Custom platforms, mobile apps, websites, management systems and integrations, built around how your business works."
);

export default function Page() {
  return <Pagina />;
}
