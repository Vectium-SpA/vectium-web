import Pagina from "@/app/(sitio)/contacto/page";
import { metadatosEn } from "@/lib/idioma/metadatos";

export const metadata = metadatosEn(
  "/contacto",
  "Contact",
  "Contact us to learn more about our digital solutions. We work from the Atacama Region, reaching all of Chile."
);

export default function Page() {
  return <Pagina />;
}
