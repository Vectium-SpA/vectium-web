import Pagina from "@/app/(sitio)/proyectos/page-client";
import { metadatosEn } from "@/lib/idioma/metadatos";

export const metadata = metadatosEn(
  "/proyectos",
  "Projects",
  "Explore our software, mobile app and website projects."
);

export default function Page() {
  return <Pagina />;
}
