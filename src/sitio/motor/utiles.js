/* eslint-disable */
// @ts-nocheck
// Trazos y funciones que comparten los dibujos y los paneles.
export const P = {
  casa: 'M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z',
  caja: 'M4 8h16v11H4zM8 8V5h8v3M4 13h16',
  stock: 'M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9',
  fac: 'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h5',
  mar: 'M4 20V10M10 20V4M16 20v-7M21 20H3',
  gen: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20c0-3.500 2.500-6 6-6s6 2.500 6 6M16 4.500a3.500 3.500 0 0 1 0 6.500M17.500 14.300c2.200.7 3.500 2.900 3.500 5.700',
  web: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  chat: 'M4 5h16v11H9l-5 4z',
  rep: 'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3',
  aj: 'M4 8h9M17 8h3M4 16h3M11 16h9M15 6v4M9 14v4',
  cam: 'M4 7h4l1.500-2.500h5L16 7h4v12H4zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z',
  wifi: 'M3 9a13 13 0 0 1 18 0M6.500 13a8 8 0 0 1 11 0M10 17a3 3 0 0 1 4 0',
  llave: 'M8 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 11h9M18 11v4M15 11v3',
  escudo: 'M12 3l7 3v6c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6zM9 12l2 2 4-4',
  imp: 'M7 9V4h10v5M7 17H4v-8h16v8h-3M7 14h10v6H7z',
  tar: 'M3 6h18v12H3zM3 10h18M7 15h4',
  firma: 'M4 18c3 0 4-12 7-12 2.500 0-1 9 1.500 9 1.500 0 2-3 3.500-3 1.200 0 1 2 4 2M4 21h16',
  libro: 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14',
  cod: 'M4 6v12M7 6v12M10 6v12M14 6v12M16.500 6v12M20 6v12',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  lap: 'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4',
  qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z',
  cam2: 'M3 7h11v10H3zM14 11h4l3 3v3h-7zM7 19.500a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400zM17 19.500a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400z',
  hoja: 'M5 19C4 10 9 4 20 4c0 11-6 16-15 15zM5 19 14 10',
  plato: 'M3 16h18M5 16a7 7 0 0 1 14 0M12 9V7M4 19h16',
  bolsa: 'M5 8h14l1 12H4zM8.500 8a3.500 3.500 0 0 1 7 0',
  tuerca:
    'M12 15.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100',
  play: 'M8 5l11 7-11 7z',
  campana: 'M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4',
};
export const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`;
export const $ = (n) =>
    '$' +
    Math.round(n)
      .toString()
      .replace(/\B(?=(\d{3})+$)/g, '.'),
  S = (a, b, x) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  },
  O = (a, b, x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, (x - a) / (b - a))), 4);
