import Pagina from "@/app/(sitio)/contacto/gracias/page";
import { metadatosEn } from "@/lib/idioma/metadatos";

export const metadata = metadatosEn(
  "/contacto/gracias",
  "Thank you for contacting us!",
  "We've received your message. We'll reply soon."
);

export default function Page() {
  return <Pagina />;
}
