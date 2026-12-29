/** La película que está corriendo. La barra la usa para ir a un tramo sin cargar el motor. */
export interface Control {
  /** Va al tramo o al cliente de ese nombre. Devuelve false si la página no lo tiene. */
  irA(id: string, suave?: boolean): boolean;
}

let actual: Control | null = null;
const esperan = new Set<() => void>();

export function ponerActual(c: Control | null) {
  actual = c;
  if (c) {
    esperan.forEach((f) => f());
    esperan.clear();
  }
}

export const controlActual = () => actual;

/** Se cumple cuando la página que llega ya tiene su motor andando, o pasado el tiempo máximo. */
export const cuandoListo = (maximo: number) =>
  new Promise<void>((r) => {
    if (actual) return r();
    esperan.add(r);
    setTimeout(r, maximo);
  });
