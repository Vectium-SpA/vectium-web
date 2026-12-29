import type { NombreIcono } from './piezas/trazos';

/** Los tres clientes: colores, íconos y panel de ejemplo. Sus textos están en textos/clientes.ts. */
export const ORDEN = ['kiuw', 'mhj', 'yoyos'] as const;
export type Mundo = (typeof ORDEN)[number];

interface DatosMundo {
  n: string;
  /** Panel que se ve en la tablet (motor/paneles.js), siempre con datos de ejemplo. */
  app: string;
  /** Fondo y cuadrícula detrás del logo. */
  lb: string;
  gl: string;
  cols: string[];
  /** Fondo de la página, de noche y de día, y acento en cada uno. */
  noche: string[];
  dia: string[];
  ac: [string, string];
  k: string;
  ic: NombreIcono[];
  pi: NombreIcono[];
}

export const MUNDOS: Record<Mundo, DatosMundo> = {
  kiuw: {
    n: 'Kiuw',
    app: 'cocina',
    lb: '#faf6ee',
    gl: 'rgba(17,16,14,.10)',
    cols: ['#11100e', '#26231f', '#f2b630', '#ffd46e', '#ef5a41', '#7fc46a'],
    noche: ['#0b0a08', '#5a3d0c', '#4a1f12', '#ffd46e'],
    dia: ['#f3ead6', '#f5cf72', '#f3b49c', '#ffffff'],
    ac: ['#f2b630', '#8a5a00'],
    k: '#f2b630',
    ic: ['coin', 'table', 'receipt', 'bell', 'truck', 'list', 'database', 'chart-bar'],
    pi: ['list', 'spark', 'pin', 'translate'],
  },
  mhj: {
    n: 'Mercado Huerto y Jardín',
    app: 'cajaPad',
    lb: '#faf5e4',
    gl: 'rgba(49,74,51,.12)',
    cols: ['#314a33', '#5b7f59', '#dce6d3', '#a46e50', '#dd5f14', '#faf5e4'],
    noche: ['#0c140e', '#2f5a35', '#5a3216', '#f0a23b'],
    dia: ['#efe9d2', '#a9c98f', '#f0b98a', '#ffffff'],
    ac: ['#a6cc8e', '#3b6b34'],
    k: '#b9dc8f',
    ic: ['coin', 'package', 'tag', 'file-text', 'calendar', 'cart', 'users', 'chart-line'],
    pi: ['box', 'list', 'calendar', 'pin'],
  },
  yoyos: {
    n: "Yoyo's Pizza",
    app: 'mesas',
    lb: '#2a1238',
    gl: 'rgba(255,255,255,.08)',
    cols: ['#be1622', '#ffcc03', '#ff7a3d', '#ff2e88', '#2bd4ff', '#2a1238'],
    noche: ['#12061a', '#7a1440', '#0e4a63', '#ffcc03'],
    dia: ['#fbe9d2', '#ffcf5a', '#ff9d9d', '#ffffff'],
    ac: ['#ffcc03', '#a8101b'],
    k: '#ffcc03',
    ic: ['table', 'receipt', 'bell', 'coin', 'calendar', 'package', 'heart', 'star'],
    pi: ['list', 'calendar', 'pin', 'translate'],
  },
};
