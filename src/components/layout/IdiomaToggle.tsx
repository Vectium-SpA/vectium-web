"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { equivalente, idiomaDe } from "@/lib/idioma/rutas";

/**
 * Botón español / inglés. Es un enlace y no un botón: cada idioma tiene su propia
 * dirección, así se puede compartir y los buscadores encuentran las dos versiones.
 */
export function IdiomaToggle({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const enIngles = idiomaDe(pathname) === "en";
  const destino = enIngles ? "es" : "en";
  const texto = enIngles ? "Ver el sitio en español" : "View the site in English";

  return (
    <Link
      href={equivalente(pathname)}
      hrefLang={destino}
      lang={destino}
      prefetch={false}
      aria-label={texto}
      title={texto}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-site-border font-[family-name:var(--font-site-sans)] text-[13px] font-semibold text-site-muted transition-colors hover:border-site-accent hover:text-site-accent ${className}`}
    >
      {destino.toUpperCase()}
    </Link>
  );
}
