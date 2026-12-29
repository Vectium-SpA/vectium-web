import Pagina from "@/app/(sitio)/soluciones/resto-web/page";
import { metadatosEn } from "@/lib/idioma/metadatos";

export const metadata = metadatosEn(
  "/soluciones/resto-web",
  "resto-web · Website and bookings for restaurants",
  "Your own website with a digital menu, online bookings and a live calendar panel for restaurants. No commission per booking and your guests' data in your name. What it looks like and what it costs."
);

export default function Page() {
  return <Pagina />;
}
