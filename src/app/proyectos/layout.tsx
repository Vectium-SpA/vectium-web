import type { Metadata } from "next";
import { alternativas } from "@/lib/idioma/metadatos";

export const metadata: Metadata = {
  alternates: alternativas("/proyectos"),
  title: "Proyectos",
  description:
    "Explora nuestros proyectos de desarrollo de software, aplicaciones móviles y páginas web.",
  openGraph: {
    title: "Proyectos | Vectium",
    description:
      "Explora nuestros proyectos de desarrollo de software, aplicaciones móviles y páginas web.",
    url: "https://www.vectium.cl/proyectos",
  },
};

export default function ProyectosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
