import type { Metadata } from "next";
import { alternativas } from "@/lib/idioma/metadatos";
import { AboutSection } from "@/components/sections/AboutSection";
import { PageHero } from "@/components/layout/PageHero";
import { SobreNosotrosContent } from "./SobreNosotrosContent";

export const metadata: Metadata = {
  alternates: alternativas("/sobre-nosotros"),
  title: "Sobre Nosotros",
  description:
    "Conoce Vectium SpA, empresa tecnológica chilena especializada en software a medida: plataformas, apps y sistemas de gestión.",
};

export default function SobreNosotrosPage() {
  return (
    <>
      <PageHero
        badge="Nuestra Historia"
        title="Impulsando la innovación desde Chile"
        description="Desarrollo de software chileno: sistemas, aplicaciones y automatizaciones hechos a la medida de cada negocio, con el estándar técnico de una empresa grande."
      />
      <AboutSection />
      <SobreNosotrosContent />
    </>
  );
}
