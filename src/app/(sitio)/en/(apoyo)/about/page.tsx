import Pagina from "@/app/(sitio)/sobre-nosotros/page";
import { metadatosEn } from "@/lib/idioma/metadatos";

export const metadata = metadatosEn(
  "/sobre-nosotros",
  "About us",
  "Meet Vectium SpA, a Chilean technology company specializing in custom software: platforms, apps and management systems."
);

export default function Page() {
  return <Pagina />;
}
