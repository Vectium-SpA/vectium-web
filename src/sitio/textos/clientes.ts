import type { Bilingue } from './tipos';

const es = {
  h: 'Tres negocios. Tres mundos.',
  p: 'Elige uno y entra.',
  ej: 'Panel con datos de ejemplo.',
  iso: 'El mismo ícono, en grande y en el teléfono.',
  f: ['El próximo mundo puede ser el tuyo.', 'Cuéntanos cómo es tu negocio y partimos por ahí.'],
  pr: 'También hacemos productos propios, como ',
  otra: 'Ver soluciones',
  mundos: {
    kiuw: {
      r: 'Sushi y comida rápida, Vallenar',
      e: 'En uso',
      w: [
        'Un día completo, de mediodía a noche.',
        'La página recorre el local hora por hora: la pizarra, la barra, el fuego y las guirnaldas de la noche.',
      ],
      s: [
        'De la mesa a la cocina, sin papelitos.',
        'El garzón toma el pedido en su celular y la comanda sale separada por área.',
      ],
      m: ['Caja', 'Mesas', 'Comandas', 'Cocina y barras', 'Reparto', 'Carta', 'Recetas', 'Reportes'],
      c: ['La carta, en el bolsillo.', 'En el celular se siente como una app: se abre rápido y se recorre con el dedo.'],
      p: ['Carta digital', 'Arma tu gohan', 'Cómo llegar', 'Español e inglés'],
      b: ['Tinta, mostaza y brasa.', 'Tomamos su logo de siempre y lo llevamos a todo: la web, el panel, el ícono y la comanda.'],
    },
    mhj: {
      r: 'Vivero y ferretería agrícola, La Serena',
      e: 'En uso',
      w: ['Una web que crece como un árbol.', 'Parte en el injerto, echa raíces, da fruta y termina en el camino al vivero.'],
      s: ['Cada planta con su código y su lugar.', 'Venta, stock, etiquetas y visitas a terreno en el mismo sistema.'],
      m: ['Caja', 'Productos y stock', 'Etiquetas', 'Cotizaciones', 'Visitas y agenda', 'Compras', 'Clientes', 'Finanzas'],
      c: ['Arma tu lista y pídela.', 'Se elige lo que gusta y se manda todo junto por WhatsApp.'],
      p: ['Catálogo', 'Mi lista', 'Pedir una visita', 'Cómo llegar'],
      b: ['Verde hoja, greda y zanahoria.', 'Dibujos propios, letra con carácter y un ícono que se reconoce en el teléfono.'],
    },
    yoyos: {
      r: 'Pizzería y restobar, Vallenar',
      e: 'Web en línea, sistema en puesta en marcha',
      w: ['De día, pizzería. De noche, restobar.', 'El mural del local, la cocina y la barra, contados como una película corta.'],
      s: ['Todo el salón en una pantalla.', 'Qué mesa espera, cuál ya pidió y cuál está por pagar.'],
      m: ['Mesas', 'Pedidos', 'Cocina y barras', 'Caja', 'Reservas', 'Inventario', 'Propinas', 'Promociones'],
      c: ['Reservar sin llamar.', 'La carta se hojea como un libro y la mesa se pide en un minuto.'],
      p: ['Carta para hojear', 'Reservas', 'Cómo llegar', 'Español e inglés'],
      b: ['Rojo, queso y neón.', 'Los colores de su mural llegan al panel, a la carta y al ícono.'],
    },
  },
};

const en: typeof es = {
  h: 'Three businesses. Three worlds.',
  p: 'Pick one and step in.',
  ej: 'Dashboard with sample data.',
  iso: 'The same icon, big and on the phone.',
  f: ['The next world could be yours.', 'Tell us about your business and we start there.'],
  pr: 'We also make our own products, like ',
  otra: 'See solutions',
  mundos: {
    kiuw: {
      r: 'Sushi and fast food, Vallenar',
      e: 'In use',
      w: [
        'A whole day, from noon to night.',
        'The site walks through the place hour by hour: the board, the bar, the fire and the evening lights.',
      ],
      s: ['From table to kitchen, no slips.', 'The waiter takes the order on a phone and it prints split by station.'],
      m: ['Till', 'Tables', 'Orders', 'Kitchen and bars', 'Delivery', 'Menu', 'Recipes', 'Reports'],
      c: ['The menu, in your pocket.', 'On the phone it feels like an app: quick to open, easy to browse.'],
      p: ['Digital menu', 'Build your gohan', 'Directions', 'Spanish and English'],
      b: ['Ink, mustard and ember.', 'We took their long-time logo everywhere: site, dashboard, icon and order slip.'],
    },
    mhj: {
      r: 'Nursery and farm supplies, La Serena',
      e: 'In use',
      w: [
        'A site that grows like a tree.',
        'It starts at the graft, takes root, bears fruit and ends on the road to the nursery.',
      ],
      s: ['Every plant with its code and place.', 'Sales, stock, labels and field visits in the same system.'],
      m: ['Till', 'Products and stock', 'Labels', 'Quotes', 'Visits and calendar', 'Purchases', 'Customers', 'Finance'],
      c: ['Build your list and order it.', 'Pick what you like and send it all at once on WhatsApp.'],
      p: ['Catalogue', 'My list', 'Book a visit', 'Directions'],
      b: ['Leaf green, clay and carrot.', 'Our own drawings, lettering with character and an icon you spot on the phone.'],
    },
    yoyos: {
      r: 'Pizzeria and bar, Vallenar',
      e: 'Site online, system being rolled out',
      w: ['Pizzeria by day. Bar by night.', 'The mural, the kitchen and the bar, told like a short film.'],
      s: ['The whole room on one screen.', 'Which table is waiting, which has ordered and which is about to pay.'],
      m: ['Tables', 'Orders', 'Kitchen and bars', 'Till', 'Bookings', 'Inventory', 'Tips', 'Promotions'],
      c: ['Book without calling.', 'The menu turns like a book and a table takes a minute.'],
      p: ['Menu to leaf through', 'Bookings', 'Directions', 'Spanish and English'],
      b: ['Red, cheese and neon.', 'The colours of their mural reach the dashboard, the menu and the icon.'],
    },
  },
};

export const clientes: Bilingue<typeof es> = { es, en };
