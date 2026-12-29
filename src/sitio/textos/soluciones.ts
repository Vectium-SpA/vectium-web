import type { Bilingue } from './tipos';

const es = {
  hero: {
    t: 'Muchas piezas. Un solo sistema.',
    p: 'Software a medida: tomamos lo que hoy tienes repartido y lo convertimos en algo tuyo, que calza.',
  },
  prob: {
    t: 'Tu negocio hoy, en seis partes.',
    p: 'Ninguna conversa con la otra, y el que las une eres tú.',
  },
  sueltas: ['Cuaderno', 'Planilla', 'WhatsApp', 'Boletas', 'Calculadora', 'Otro sistema'],
  giro: {
    t: 'Las juntamos en un solo sistema.',
    p: 'Se ve simple. Por dentro, cada capa hace su trabajo.',
  },
  todo: {
    t: 'Todo lo que puede llevar.',
    p: 'Toca un ícono para verlo funcionar.',
  },
  fin: {
    t: 'Ahora, con las piezas de tu negocio.',
    p: 'Cuéntanos qué usas hoy y te decimos cómo lo juntaríamos.',
  },
  ver: 'Ver a quiénes',
};

const en: typeof es = {
  hero: {
    t: 'Many pieces. One system.',
    p: 'Custom software: we take what you have scattered and turn it into something yours that fits.',
  },
  prob: {
    t: 'Your business today, in six pieces.',
    p: 'None talks to the others, and you hold them together.',
  },
  sueltas: ['Notebook', 'Spreadsheet', 'WhatsApp', 'Receipts', 'Calculator', 'Other system'],
  giro: {
    t: 'We bring them into one system.',
    p: 'It looks simple. Inside, every layer does its job.',
  },
  todo: {
    t: 'Everything it can include.',
    p: 'Tap an icon to see it work.',
  },
  fin: {
    t: 'Now, with your own pieces.',
    p: 'Tell us what you use today and we will tell you how we would bring it together.',
  },
  ver: 'See for whom',
};

export const soluciones: Bilingue<typeof es> = { es, en };
