"use client";

import { ProveedorDiccionario } from "../contexto";
import { diagnostico } from "./diagnostico";
import { sitio } from "./sitio";

// De cliente para que los textos vayan en un archivo JS que se guarda en caché, y no
// repetidos dentro del HTML de cada página.

export function ProveedorIngles({ children }: { children: React.ReactNode }) {
  return <ProveedorDiccionario dic={sitio}>{children}</ProveedorDiccionario>;
}

export function ProveedorDiagnosticoIngles({ children }: { children: React.ReactNode }) {
  return <ProveedorDiccionario dic={diagnostico}>{children}</ProveedorDiccionario>;
}
