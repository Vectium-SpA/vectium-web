/**
 * Español e inglés del sitio corporativo. El español vive en la raíz y el inglés en /en.
 * Farmateca no se traduce: sus rutas no están en esta tabla y `ruta()` las deja igual.
 *
 * Para sumar una página: agregarla acá, crear su `page.tsx` en `src/app/en/` y escribir
 * sus textos en `en/sitio.ts`.
 */

export type Idioma = "es" | "en";

/** Dominio final (vectium.cl redirige acá): canonical y hreflang no deben apuntar a un redirect. */
export const SITIO = "https://www.vectium.cl";

export const RUTAS = {
  "/": "/en",
  "/sobre-nosotros": "/en/about",
  "/soluciones": "/en/solutions",
  "/clientes": "/en/clients",
  "/cotizar": "/en/quote",
  "/soluciones/resto-web": "/en/solutions/resto-web",
  "/como-trabajamos": "/en/how-we-work",
  "/diagnostico": "/en/assessment",
  "/proyectos": "/en/projects",
  "/contacto": "/en/contact",
  "/contacto/gracias": "/en/contact/thanks",
  "/faq": "/en/faq",
  "/privacidad": "/en/privacy",
  "/terminos": "/en/terms",
  "/eliminacion-de-datos": "/en/data-deletion",
} as const;

export type RutaEs = keyof typeof RUTAS;

const A_INGLES: Record<string, string> = RUTAS;
const A_ESPANOL: Record<string, string> = Object.fromEntries(Object.entries(RUTAS).map(([es, en]) => [en, es]));

export function idiomaDe(pathname: string): Idioma {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";
}

/** El enlace interno en el idioma pedido. Conserva `?consulta` y `#ancla`; lo que no está en la tabla queda igual. */
export function ruta(href: string, idioma: Idioma): string {
  if (idioma === "es") return href;
  const [, base, resto] = /^([^?#]*)(.*)$/.exec(href) ?? ["", href, ""];
  return base in A_INGLES ? A_INGLES[base] + resto : href;
}

/** La misma página en el otro idioma (la portada, si no tiene equivalente). */
export function equivalente(pathname: string): string {
  const p = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  return idiomaDe(p) === "en" ? (A_ESPANOL[p] ?? "/") : (A_INGLES[p] ?? "/en");
}
