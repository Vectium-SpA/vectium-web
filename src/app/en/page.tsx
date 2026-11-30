import Pagina from "@/app/page";
import { metadatosEn } from "@/lib/idioma/metadatos";

export const metadata = metadatosEn(
  "/",
  "Software tailored to your business",
  "Chilean technology company specializing in custom software: platforms, apps and management systems built around how each business works."
);

export default function Page() {
  return <Pagina />;
}
