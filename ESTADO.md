# Estado de vectium-web (vectium.cl + Farmateca web)

> **Al 2026-12-29.** Punto de entrada para retomar. Conexiones, variables, mudanza al Mac y detalle de Meta:
> `traspasos/historial-estado.md`. Cómo está hecho el código: `CLAUDE.md`.
> 🔴 Repo **público** y `main` se despliega solo a producción, donde también corre Farmateca con usuarios reales.

## Dónde quedó
**El sitio nuevo está construido en la rama `claude/sitio-nuevo-2f8499`, sin publicar.** Partes 0 a 8 del plan
(`_entrada.local.design/PLAN-CODIGO.md`, fuera de git). `main` sigue con el sitio anterior.

- Cuatro páginas: Inicio, Soluciones, Clientes y Cotizar, en español e inglés, de día y de noche.
- Las páginas de apoyo (FAQ, legales, diagnóstico, cómo trabajamos, resto-web) llevan la barra y el pie nuevos.
- `/proyectos`, `/contacto`, `/contacto/gracias` y `/sobre-nosotros` redirigen (temporal, 307), también en inglés.
- `/api/contacto` acepta el formulario nuevo (WhatsApp **o** correo, mensaje opcional) y los formatos anteriores.
- Ley 21.719 corregida en la FAQ (rige desde el 15-10-2027) y privacidad al día con el formulario nuevo.

## Comprobado el 29-12-2026
- Comparado por píxel con el borrador en 1440×900, 1280×720, 820×1180, 390×844 y 360×640. Las diferencias son el cuadro del
  video en que cayó la foto y la foto fija del celular en Clientes, que el borrador no tenía.
- 36 pruebas con clics reales en cada tamaño; Safari en iPhone simulado (Inicio, Clientes, Cotizar).
- Farmateca: 20 rutas en dos tamaños, sin cambios de estructura, letra ni color. No se probó el ingreso con una cuenta.
- Correos del formulario contra un servidor SMTP de mentira, en local. **Guardar en Firestore no se probó** con el formato nuevo.
- Sin JavaScript, sin WebGL2 y con «reducir movimiento», la página se lee completa.
- En celular lento simulado: Inicio muestra lo principal en 1,4 s (antes 1,2 s); Soluciones en 1,5 s (antes 4,0 s).

## Ajustes tras verlo Andrés en su teléfono (29-12)
- Los marcos de vidrio ya no se despegan al estirar la página más allá del final (Safari). Reproducido y corregido.
- La nitidez sube sola mientras el equipo aguante, y baja si pierde cuadros (`motor/calidad.ts`, prueba en `scripts/revision/calidad.mts`).
- Chrome bajaba la animación a 30 cuadros por culpa de los videos: corregido en Inicio y Clientes, medido a 60.
- Rehechos el bloque del QR en celular, los textos del pie (con el logo de fondo) y la FAQ. Falta su visto bueno.

- El fondo se funde con las barras del teléfono; en Inicio se entra a cada cliente tocando su pantalla o el botón de la tarjeta.

## Los paneles por dentro (29-12)
- En Clientes, la tablet recorre ocho pestañas reales y «Ver el panel completo» abre un visor con todo: Kiuw 41 láminas, Yoyo's 42 y
  Huerto y Jardín 34 (computador, celular, lo que imprime y hojas de sus guías). Tramo nuevo: «Y les enseñamos a usarlo».
- **Todo con datos inventados**, de copias de cada sistema sin conexión a sus bases. Se rehacen con lo que está en
  `_entrada.local.paneles/` de la carpeta principal (fuera de git): capturadores, datos, textos y `pone.py`, que arma imágenes y JSON.
- Las imágenes están solo en español; los textos que las explican, en los dos idiomas.
- Probado en la vista previa, no en el Mac (tope de 16 GB): abrir la rama en Vercel y correr `_entrada.local.paneles/pruebas/`.

## Falta para publicar (parte 9)
1. **Andrés:** visto bueno de los ajustes y de los paneles en su teléfono.
2. ✅ **Equipos, resuelto el 29-12:** el título dice «computador, tablet y celular» (`NOMBRES` en `src/sitio/equipos.ts`) y el celular ya
   no lleva la isla negra del iPhone (video grabado de nuevo con `scripts/revision/grabar_equipos.py`).
3. ✅ **Permiso de los tres clientes:** Andrés confirmó el 29-12 que autorizan mostrar todo, salvo información real.
4. **Con su OK:** una solicitud real de punta a punta desde la vista previa (guarda y manda correo de verdad) y borrarla después.
5. **OK escrito de Andrés** para el merge a `main`. Si algo falla: volver al despliegue anterior en Vercel y revertir el merge.

## Después de publicar
- Pasar las redirecciones a permanentes cuando lleve un tiempo estable (`next.config.js`).
- El pie nuevo no enlaza la FAQ ni el boletín, como en el borrador: la FAQ queda en el mapa del sitio y el boletín, sin formulario.

## Otros pendientes
- **WhatsApp, Vectium como Tech Provider de Meta:** privacidad, términos y `/eliminacion-de-datos` publicados. Falta que Andrés suba los
  documentos de la verificación y cree la app; antes del primer cliente, el anexo de encargo de tratamiento de datos.
- Volver privado el repo (Vercel ya es Pro): decide Andrés.
- Alertas de Dependabot que dependen de `firebase` y `firebase-admin`: no actualizar a ciegas.
- Andrés: probar un pago de Farmateca web (Flow) y borrar en Firestore los registros «PRUEBA…» del 16-10.
- **Decidido, no volver a proponerlo:** la cifra de `/farmateca` (2.556) se deja como está.
