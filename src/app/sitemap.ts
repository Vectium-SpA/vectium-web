import type { MetadataRoute } from "next";
import { idiomasDe } from "@/lib/idioma/metadatos";
import { RUTAS, SITIO, type RutaEs } from "@/lib/idioma/rutas";

type Entrada = MetadataRoute.Sitemap[number];

// Las páginas del sitio: cada una sale dos veces (español e inglés), con su hreflang.
const PAGINAS: [RutaEs, Entrada["changeFrequency"], number][] = [
  ["/", "monthly", 1.0],
  ["/sobre-nosotros", "monthly", 0.8],
  ["/soluciones", "monthly", 0.8],
  ["/soluciones/resto-web", "monthly", 0.8],
  ["/como-trabajamos", "monthly", 0.8],
  ["/diagnostico", "monthly", 0.8],
  ["/contacto", "monthly", 0.9],
  ["/proyectos", "weekly", 0.9],
  ["/privacidad", "yearly", 0.3],
  ["/terminos", "yearly", 0.3],
  ["/eliminacion-de-datos", "yearly", 0.3],
  ["/faq", "monthly", 0.6],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    ...PAGINAS.flatMap(([es, changeFrequency, priority]): Entrada[] =>
      [es, RUTAS[es]].map((p) => ({
        url: p === "/" ? SITIO : SITIO + p,
        lastModified,
        changeFrequency,
        priority,
        alternates: { languages: idiomasDe(es) },
      }))
    ),
    { url: "https://vectium.cl/farmateca/web", lastModified, changeFrequency: "weekly", priority: 0.8 },
  ];
}
