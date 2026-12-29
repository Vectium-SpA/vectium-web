import type { Bilingue } from './tipos';

const es = {
  hero: {
    t: 'Nada genérico. Hecho para ti.',
    p: 'Software a medida para manejar tu negocio completo, desde cualquier pantalla.',
  },
  prob: {
    t: 'Con lo genérico, el que se adapta eres tú.',
    p: 'Un cuaderno para esto, una planilla para lo otro y un sistema que casi sirve.',
  },
  panel: {
    t: 'Todo tu negocio en una pantalla.',
    p: 'Ventas, stock, utilidad, equipo y página web. En vivo, y hecho a tu manera.',
  },
  equipos: {
    p: 'El mismo sistema, acomodado a cada pantalla. Lo que pasa en uno se ve en los demás.',
  },
  cli: {
    t: 'Cada cliente, su propio mundo.',
    p: 'Toca la pantalla o el nombre para entrar',
    entrar: 'Entrar a',
  },
  casos: [
    {
      n: 'Kiuw',
      r: 'Sushi y comida rápida',
    },
    {
      n: 'Mercado Huerto y Jardín',
      r: 'Vivero y ferretería agrícola',
    },
    {
      n: "Yoyo's Pizza",
      r: 'Pizzería y restobar',
    },
    {
      n: 'Farmateca',
      r: 'Producto propio',
    },
  ],
  puerta: {
    t: 'Esto es lo que se ve. Por dentro hay más.',
    p: 'Entra a Soluciones y mira cómo seis cosas sueltas se vuelven un solo sistema.',
    b: 'Entrar a Soluciones',
  },
  tecnologias: [
    'Inteligencia artificial',
    'Lectura de facturas',
    'WhatsApp',
    'Medios de pago',
    'Impresoras térmicas',
    'Código de barras',
    'QR',
    'Google Workspace',
    'Excel',
    'Facturas del SII en XML',
    'Funciona sin internet',
    'Verificación en dos pasos',
    'Notificaciones',
    'Reservas',
    'App instalable',
  ],
  nos: {
    t: 'Trabajamos contigo, codo a codo.',
    pasos: [
      ['chat-text', 'Conversamos', 'Nos cuentas cómo trabajas y qué te quita tiempo. No tiene costo.'],
      ['file-text', 'Te mandamos una propuesta', 'Con el alcance, el plazo y el precio por escrito. Sin letra chica.'],
      [
        'layers',
        'Construimos por partes',
        'La misma persona que te escuchó lo diseña y lo programa. Lo vas usando antes del final.',
      ],
      ['graduation', 'Te enseñamos y seguimos', 'Capacitamos a tu equipo, con guías paso a paso, y quedamos cerca.'],
    ],
    sellos: [
      ['lock', 'Tus datos son tuyos'],
      ['shield', 'Pensado para la ley chilena'],
    ],
  },
  faq: {
    t: 'Lo que todos preguntan',
    q: [
      [
        'Cuánto cuesta',
        'coin',
        'q_costo',
        'Depende de lo que necesites. Conversamos sin costo y te mandamos una propuesta escrita, con el valor neto y con IVA.',
      ],
      [
        'Cuánto demora',
        'clock',
        'q_plazo',
        'La propuesta trae el plazo y las etapas. Se entrega por partes: empiezas a usarlo antes del final.',
      ],
      [
        'Y si ya tengo un sistema',
        'link',
        'q_sistema',
        'Lo revisamos contigo. Si sirve, lo mejoramos o lo conectamos. No lo cambiamos por cambiar.',
      ],
      [
        'Qué pasa con mis datos',
        'lock',
        'q_datos',
        'Son tuyos. Si un día te vas, te los llevas en Excel o CSV, incluso si queda un pago pendiente.',
      ],
      [
        'Me enseñan a usarlo',
        'graduation',
        'q_guia',
        'Sí. Capacitamos a tu equipo y te queda una guía. No necesitas saber de tecnología.',
      ],
    ],
  },
};

const en: typeof es = {
  hero: {
    t: 'Nothing generic. Built for you.',
    p: 'Custom software to run your whole business, from any screen.',
  },
  prob: {
    t: 'With generic software, you do the adapting.',
    p: 'A notebook for this, a spreadsheet for that, and a system that almost works.',
  },
  panel: {
    t: 'Your whole business on one screen.',
    p: 'Sales, stock, margin, team and website. Live, and made your way.',
  },
  equipos: {
    p: 'The same system, arranged for each screen. What happens on one shows on the others.',
  },
  cli: {
    t: 'Every client, a world of its own.',
    p: 'Tap the screen or the name to step in',
    entrar: 'Step into',
  },
  casos: [
    {
      n: 'Kiuw',
      r: 'Sushi and fast food',
    },
    {
      n: 'Mercado Huerto y Jardín',
      r: 'Nursery and farm supplies',
    },
    {
      n: "Yoyo's Pizza",
      r: 'Pizzeria and bar',
    },
    {
      n: 'Farmateca',
      r: 'Our own product',
    },
  ],
  puerta: {
    t: 'This is what you see. There is more inside.',
    p: 'Open Solutions and watch six loose things become one system.',
    b: 'Open Solutions',
  },
  tecnologias: [
    'Artificial intelligence',
    'Invoice reading',
    'WhatsApp',
    'Payment methods',
    'Thermal printers',
    'Barcodes',
    'QR',
    'Google Workspace',
    'Excel',
    'Tax invoices in XML',
    'Works offline',
    'Two-step verification',
    'Notifications',
    'Bookings',
    'Installable app',
  ],
  nos: {
    t: 'We work with you, side by side.',
    pasos: [
      ['chat-text', 'We talk', 'You tell us how you work and what eats up your time. It is free.'],
      ['file-text', 'You get a proposal', 'Scope, dates and price in writing. No small print.'],
      ['layers', 'We build in parts', 'The person who listened designs it and codes it. You start using it before the end.'],
      ['graduation', 'We teach you and stay', 'We train your team, with step-by-step guides, and stay close.'],
    ],
    sellos: [
      ['lock', 'Your data is yours'],
      ['shield', 'Made with Chilean law in mind'],
    ],
  },
  faq: {
    t: 'What everyone asks',
    q: [
      [
        'What does it cost',
        'coin',
        'q_costo',
        'It depends on what you need. The first talk is free and you get a written proposal, with net and VAT-inclusive prices.',
      ],
      [
        'How long does it take',
        'clock',
        'q_plazo',
        'The proposal sets the dates and stages. We deliver in parts, so you start using it before the end.',
      ],
      [
        'What if I already have a system',
        'link',
        'q_sistema',
        'We review it with you. If it works, we improve or connect it. We don’t replace for the sake of it.',
      ],
      [
        'What about my data',
        'lock',
        'q_datos',
        'It is yours. If you leave, you take it in Excel or CSV, even with a payment pending.',
      ],
      ['Will you teach us', 'graduation', 'q_guia', 'Yes. We train your team and leave a guide. No technical knowledge needed.'],
    ],
  },
};

export const inicio: Bilingue<typeof es> = { es, en };
