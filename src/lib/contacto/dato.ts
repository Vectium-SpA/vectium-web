/**
 * «WhatsApp o correo»: un solo campo, dos posibles respuestas. Lo usan el formulario de
 * /cotizar y el servidor, para que acepten exactamente lo mismo.
 */
export type Dato = { email: string } | { telefono: string };

export function leerDato(texto: string): Dato | null {
  const t = texto.trim();
  if (/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>".]{2,}$/.test(t) && t.length <= 254) return { email: t.toLowerCase() };
  const digitos = t.replace(/\D/g, '').length;
  if (/^[+]?[\d\s().-]{8,24}$/.test(t) && digitos >= 8 && digitos <= 15) return { telefono: t };
  return null;
}
