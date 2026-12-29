import Pagina from "@/app/(sitio)/faq/page";
import { metadatosEn } from "@/lib/idioma/metadatos";

export const metadata = metadatosEn(
  "/faq",
  "Frequently asked questions",
  "Services, pricing and electronic invoicing, contracts, software ownership, personal data protection (Chilean Law 21.719), technologies and Farmateca: the answers before starting a project with Vectium."
);

export default function Page() {
  return <Pagina />;
}
