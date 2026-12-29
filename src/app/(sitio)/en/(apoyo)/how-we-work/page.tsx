import Pagina from "@/app/(sitio)/como-trabajamos/page";
import { metadatosEn } from "@/lib/idioma/metadatos";

export const metadata = metadatosEn(
  "/como-trabajamos",
  "How we work",
  "The stages of a project with Vectium, what you get at the end and the Chilean rules it is built under: personal data, intellectual property, payments and invoicing."
);

export default function Page() {
  return <Pagina />;
}
