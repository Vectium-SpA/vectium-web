import { ruta, type Idioma } from '@/lib/idioma/rutas';

export const WHATSAPP = '56992841001';
export const CORREO = 'contacto@vectium.cl';

export const enlaceWhatsApp = (texto: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

/** Enlaces internos del sitio en el idioma pedido. */
export const ir = (idioma: Idioma) => (href: string) => ruta(href, idioma);
