import type { Metadata } from "next";
import { RUTAS, SITIO, type RutaEs } from "./rutas";

const absoluta = (p: string) => (p === "/" ? SITIO : SITIO + p);

/** hreflang de una página. Se usa en los metadatos y en el sitemap. */
export function idiomasDe(es: RutaEs) {
  return { "es-CL": absoluta(es), en: absoluta(RUTAS[es]), "x-default": absoluta(es) };
}

/** canonical + hreflang de la versión en español. */
export function alternativas(es: RutaEs): NonNullable<Metadata["alternates"]> {
  return { canonical: absoluta(es), languages: idiomasDe(es) };
}

/** Metadatos completos de la versión en inglés. `title` es el de la pestaña, sin « | Vectium». */
export function metadatosEn(es: RutaEs, title: string, description: string): Metadata {
  const completo = `${title} | Vectium`;
  return {
    title: { absolute: completo },
    description,
    alternates: { canonical: absoluta(RUTAS[es]), languages: idiomasDe(es) },
    openGraph: {
      type: "website",
      locale: "en_US",
      alternateLocale: "es_CL",
      url: absoluta(RUTAS[es]),
      siteName: "Vectium",
      title: completo,
      description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Vectium" }],
    },
    twitter: { card: "summary_large_image", title: completo, description, images: ["/og-image.png"] },
  };
}
