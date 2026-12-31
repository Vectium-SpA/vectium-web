# Estado de vectium-web (vectium.cl + Farmateca web)

> **Al 2026-12-29.** Punto de entrada para retomar. Conexiones, variables, mudanza al Mac y detalle de Meta:
> `traspasos/historial-estado.md`. Cómo está hecho el código: `CLAUDE.md`.
> 🔴 Repo **público** y `main` se despliega solo a producción, donde también corre Farmateca con usuarios reales.

## Dónde quedó
**El sitio nuevo está publicado en vectium.cl desde el 29-12-2026** (PR 25, merge `ad70a90`), con el OK escrito de Andrés.
El plan y los borradores están en `_entrada.local.design/`, fuera de git y respaldados.

- Cuatro páginas: Inicio, Soluciones, Clientes y Cotizar, en español e inglés, de día y de noche.
- Las páginas de apoyo (FAQ, legales, diagnóstico, cómo trabajamos, resto-web) llevan la barra y el pie nuevos.
- `/proyectos`, `/contacto`, `/contacto/gracias` y `/sobre-nosotros` redirigen (temporal, 307), también en inglés.
- `/api/contacto` acepta el formulario nuevo (WhatsApp **o** correo, mensaje opcional) y los formatos anteriores.
- Ley 21.719 corregida en la FAQ (rige desde el 15-10-2027) y privacidad al día con el formulario nuevo.

## Comprobado el 29-12-2026
- Comparado por píxel con el borrador en 1440×900, 1280×720, 820×1180, 390×844 y 360×640. Las diferencias son el cuadro del
  video en que cayó la foto y la foto fija del celular en Clientes, que el borrador no tenía.
- 36 pruebas con clics reales en cada tamaño; Safari en iPhone simulado (Inicio, Clientes, Cotizar).
- Farmateca: 20 rutas en dos tamaños, sin cambios de estructura, letra ni color. Con la cuenta de Andrés en la vista previa:
  ingreso, Premium, búsqueda, fichas, favoritos, ajustes y farmacias. No se probó un pago.
- Correos del formulario contra un servidor SMTP de mentira, en local. Después, una solicitud real desde la vista previa:
  quedó en Firestore, el servidor aceptó el aviso y la respuesta automática, y el registro de prueba ya se borró.
- Sin JavaScript, sin WebGL2 y con «reducir movimiento», la página se lee completa.
- En celular lento simulado: Inicio muestra lo principal en 1,4 s (antes 1,2 s); Soluciones en 1,5 s (antes 4,0 s).

## Visto bueno de Andrés (29-12)
Vio la vista previa y respondió «se ven bien» por **los paneles por dentro**: en Clientes, la tablet recorre ocho pestañas y «Ver el panel
completo» abre un visor con todo. En ese mismo enlace iban sus otros pedidos (vidrio, nitidez, fondo que se funde con las barras, pie, QR, FAQ
y entrar a cada cliente tocando su pantalla); no pidió más cambios.
- Láminas: Kiuw 41, Yoyo's 42, Huerto y Jardín 34 (computador, celular, impresos y guías). **Todo con datos inventados**; los tres clientes
  autorizan mostrar todo, salvo información real.
- Se rehacen con `_entrada.local.paneles/LEEME.md`, en la carpeta principal (fuera de git). Las imágenes están solo en español.
- El Mac tiene tope de 16 GB: compilar en Vercel (subir la rama) y probar contra la vista previa con `_entrada.local.paneles/pruebas/`.

## Publicación (29-12-2026)
- Revisado en vectium.cl: ninguna página fija anterior da 404, redirecciones en los dos idiomas, 23 direcciones del mapa del sitio, 11 páginas
  en computador y celular sin errores, el formulario valida (sin guardar) y los datos de Farmateca salen iguales que antes.
- Farmateca en vectium.cl con la cuenta de Andrés: ingreso, Premium, búsqueda, fichas, favoritos, ajustes y farmacias, sin errores.
- **Volver atrás:** restaurar en Vercel `dpl_2VXnKcCWQcmZamZZGTnxf6QVxmKS` (`becbf4a`) y revertir con `git revert -m 1 ad70a90`.

## Diseño y motor, para reutilizar
- El motor 3D, las escenas, los 29 dibujos animados y el sistema de diseño quedaron en la bóveda de Andrés, en `conocimiento/codigo/sitio-pelicula/`,
  `conocimiento/diseno/sitio-metal-y-vidrio.md` y `conocimiento/metodos/rediseno-en-rondas-de-borradores.md`.
- Si el motor mejora aquí, la mejora se copia allá.

## Después de publicar
- Pasar las redirecciones a permanentes cuando lleve un tiempo estable (`next.config.js`).
- El pie nuevo no enlaza la FAQ ni el boletín, como en el borrador: la FAQ queda en el mapa del sitio y el boletín, sin formulario.

## Otros pendientes
- **WhatsApp:** privacidad, términos y `/eliminacion-de-datos` están publicados; no cambiarlos ni moverlos sin preguntar. El trámite lo lleva la
  madre de Andrés, en su bóveda.
- **Anuncio de Tech Provider en `/soluciones`** (30-12-2026, con el OK de Andrés): tramo `tech-provider`, entre «Todo lo que puede llevar» y el cierre.
  Texto cerrado en `textos/techProvider.ts`; animación en `motor/escenas/tech-provider.ts`. El resto de la escena quedó igual, comparado punto por punto.
- Volver privado el repo (Vercel ya es Pro): decide Andrés.
- **Alertas de Dependabot: las 21 corregidas el 29-12-2026.** `firebase-admin` 14.7 y paquetes indirectos; `overrides` en `package.json` lleva
  `@grpc/grpc-js` a 1.14 dentro de `@firebase/firestore`, y se quita al pasar a `firebase` 13. El código que recibe el navegador no cambió;
  Firestore del servidor se probó con lectura, escritura y transacción. Volver atrás: revertir ese PR.
- Andrés: probar un pago de Farmateca web (Flow) y borrar en Firestore los registros «PRUEBA…» del 16-10.
- **Decidido, no volver a proponerlo:** la cifra de `/farmateca` (2.556) se deja como está.
