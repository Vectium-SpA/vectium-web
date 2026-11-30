import type { Metadata } from "next";
import { alternativas } from "@/lib/idioma/metadatos";
import { GraciasContenido } from "./GraciasContenido";

export const metadata: Metadata = {
  title: "¡Gracias por contactarnos!",
  description:
    "Hemos recibido tu mensaje correctamente. Te responderemos pronto.",
  alternates: alternativas("/contacto/gracias"),
};

export default function GraciasPage() {
  return <GraciasContenido />;
}
