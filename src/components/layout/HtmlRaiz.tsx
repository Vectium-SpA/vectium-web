"use client";

import { useIdioma } from "@/lib/idioma/contexto";

/**
 * El <html> del layout raíz. Es de cliente solo para saber la ruta: así `lang` sale bien
 * escrito en el HTML estático de /en y cambia al navegar, sin volver dinámicas las páginas
 * (leer encabezados en el layout las sacaría de la caché). En Farmateca queda en "es".
 *
 * suppressHydrationWarning lo pide next-themes: escribe data-theme en el <html> antes de
 * que React hidrate, así que servidor y cliente difieren en ese atributo a propósito.
 */
export function HtmlRaiz({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <html lang={useIdioma()} suppressHydrationWarning className={className}>
      {children}
    </html>
  );
}
