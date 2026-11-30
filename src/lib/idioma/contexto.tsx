"use client";

import { createContext, useCallback, useContext } from "react";
import { usePathname } from "next/navigation";
import { idiomaDe, type Idioma } from "./rutas";

/**
 * Los componentes se escriben en español: `t("Texto")`. En español devuelve lo mismo; en
 * inglés lo busca en el diccionario. La clave es el propio texto, así que al cambiar una
 * frase en español hay que cambiar su clave en `en/*.ts` (lo revisa
 * `node scripts/cruce-idioma.mts`). Lo que falte queda en español, nunca vacío
 * (con `I18N_ESTRICTO=1 npm run build`, el build se detiene y dice qué falta).
 *
 * El diccionario llega por contexto desde `/en/layout.tsx`: quien navega en español (o en
 * Farmateca) no lo descarga.
 */
export type Diccionario = Record<string, string>;

const Contexto = createContext<Diccionario | null>(null);

/** Suma un diccionario a los que ya hubiera más arriba. */
export function ProveedorDiccionario({ dic, children }: { dic: Diccionario; children: React.ReactNode }) {
  const previo = useContext(Contexto);
  return <Contexto.Provider value={previo ? { ...previo, ...dic } : dic}>{children}</Contexto.Provider>;
}

export function useIdioma(): Idioma {
  return idiomaDe(usePathname());
}

export type Traductor = <T extends string | undefined>(texto: T) => T;

function buscar<T extends string | undefined>(dic: Diccionario | null, texto: T): T {
  if (!dic || !texto) return texto;
  const en = dic[texto];
  if (en === undefined && process.env.I18N_ESTRICTO && /[A-Za-zÁ-ú]/.test(texto)) throw new Error(`Falta en inglés: «${texto}»`);
  return (en as T | undefined) ?? texto;
}

export function useTraductor(): Traductor {
  const dic = useContext(Contexto);
  return useCallback<Traductor>((texto) => buscar(dic, texto), [dic]);
}

/** Para el menú y el pie, que viven fuera de `/en/layout.tsx` y traen su propio diccionario chico. */
export function useTraductorDe(dic: Diccionario): Traductor {
  const idioma = useIdioma();
  return useCallback<Traductor>((texto) => buscar(idioma === "en" ? dic : null, texto), [dic, idioma]);
}
