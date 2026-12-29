'use client';

import type { ReactNode } from 'react';
import type { Mundo } from '../mundos';
import { abrirRecorrido } from './abrir';

interface Props {
  mundo: Mundo;
  /** Lámina donde abre. Sin ella, parte por la primera. */
  en?: string;
  clase: string;
  etiqueta?: string;
  children: ReactNode;
}

export function BotonRecorrido({ mundo, en, clase, etiqueta, children }: Props) {
  return (
    <button type="button" className={clase} aria-haspopup="dialog" aria-label={etiqueta} onClick={() => abrirRecorrido({ mundo, en })}>
      {children}
    </button>
  );
}
