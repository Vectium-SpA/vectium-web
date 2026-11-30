import type { Metadata } from "next";
import { alternativas } from "@/lib/idioma/metadatos";
import FAQPage from './page-client';

export const metadata: Metadata = {
  alternates: alternativas("/faq"),
  title: "Preguntas frecuentes",
  description:
    "Servicios, precios y facturación electrónica, contratos, propiedad del software, protección de datos personales (Ley 21.719), tecnologías y Farmateca: las respuestas antes de empezar un proyecto con Vectium.",
};

export default function Page() {
  return <FAQPage />;
}
