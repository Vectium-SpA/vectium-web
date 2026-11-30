"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useIdioma } from "./contexto";
import { ruta } from "./rutas";

/** `next/link` que lleva a la página en el idioma actual. */
export function Enlace({ href, ...resto }: ComponentProps<typeof NextLink>) {
  const idioma = useIdioma();
  return <NextLink href={typeof href === "string" ? ruta(href, idioma) : href} {...resto} />;
}
