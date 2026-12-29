"use client";

import { usePathname } from "next/navigation";

/** Farmateca va dentro de <main>, como siempre; el sitio pone el suyo en `(sitio)/layout.tsx`, entre la barra y el pie. */
export function Contenido({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith("/farmateca") ? <main>{children}</main> : <>{children}</>;
}
