import type { Bilingue } from './tipos';

const es = {
  menu: {
    ini: 'Inicio',
    sol: 'Soluciones',
    cli: 'Clientes',
    nos: 'Nosotros',
    cta: 'Cotiza tu proyecto',
    ctc: 'Cotiza',
    ver: 'Ver soluciones',
  },
  pie: {
    l: ['Privacidad', 'Términos'],
    s: 'Software a medida, hecho en Chile para un solo negocio a la vez.',
    d: 'VECTIUM SPA · RUT 78.312.836-5',
    d2: 'El Trovador 4280, Of. 307, Las Condes, Santiago',
    f: '+56 9 9284 1001',
    c: 'contacto@vectium.cl',
  },
  baja: 'Baja para verlo',
  fincta: {
    t: 'Cuéntanos qué te quita tiempo.',
    p: 'Tocas lo que necesitas, dejas tu contacto y te respondemos con una idea concreta.',
    w: 'Escribir por WhatsApp',
  },
  whatsapp: 'Hola, vengo de la página. Me gustaría conversar sobre mi negocio',
};

const en: typeof es = {
  menu: {
    ini: 'Home',
    sol: 'Solutions',
    cli: 'Clients',
    nos: 'About us',
    cta: 'Get a quote',
    ctc: 'Quote',
    ver: 'See solutions',
  },
  pie: {
    l: ['Privacy', 'Terms'],
    s: 'Custom software, made in Chile for one business at a time.',
    d: 'VECTIUM SPA · RUT 78.312.836-5',
    d2: 'El Trovador 4280, Of. 307, Las Condes, Santiago',
    f: '+56 9 9284 1001',
    c: 'contacto@vectium.cl',
  },
  baja: 'Scroll to see it',
  fincta: {
    t: 'Tell us what eats up your time.',
    p: 'Tap what you need, leave your contact and we reply with a concrete idea.',
    w: 'Write on WhatsApp',
  },
  whatsapp: 'Hi, I come from your website. I would like to talk about my business',
};

export const comun: Bilingue<typeof es> = { es, en };
