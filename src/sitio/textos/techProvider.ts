import type { Bilingue } from './tipos';

/*
 * 🔴 Texto cerrado: no se cambia ni una palabra, ni se separa el título de la declaración y del aviso, sin que Andrés lo vea antes.
 * Sin logos de otras marcas. El porqué está en su bóveda: `conocimiento/metodos/tech-provider-de-whatsapp.md`.
 */
const es = {
  t: ['Vectium ya es', 'Tech Provider.'],
  declara: 'Vectium SpA es proveedor de tecnología (Tech Provider) de WhatsApp Business Platform, con su negocio verificado por Meta.',
  hace: 'Vectium hace software a la medida de cada negocio.',
  sitio: 'vectium.cl',
  marcas: 'WhatsApp y Meta son marcas de Meta Platforms, Inc., que no patrocina ni respalda a Vectium. Vectium no es Meta Business Partner.',
};

const en: typeof es = {
  t: ['Vectium is now a', 'Tech Provider.'],
  declara: 'Vectium SpA is a technology provider (Tech Provider) for the WhatsApp Business Platform, and its business is verified by Meta.',
  hace: 'Vectium makes software to fit each business.',
  sitio: 'vectium.cl',
  marcas: 'WhatsApp and Meta are trademarks of Meta Platforms, Inc., which does not sponsor or endorse Vectium. Vectium is not a Meta Business Partner.',
};

export const techProvider: Bilingue<typeof es> = { es, en };
