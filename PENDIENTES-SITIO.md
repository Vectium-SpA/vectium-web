# Pendientes del sitio Vectium

> 📜 **Histórico.** El 29-12-2026 se publicó el sitio nuevo (PR 25). Los pendientes vigentes están en `ESTADO.md`.

**Generado:** 2026-08-14 · **Estado:** ✅ **PR [#3](https://github.com/Vectium-SpA/vectium-web/pull/3) MERGEADO a `main` el 2026-08-14** (commit `b58f5d5`, 23 commits). **Desplegado y verificado en `vectium.cl`.**

Orden de la lista = orden sugerido para hacerlo. Lo de arriba desbloquea lo de abajo.

---

## 🆕 2026-10-12 — Formulario por servidor, analítica y lint (PR #4, mergeado a `main` el 2026-10-12)

- ✅ `/api/contacto` reemplaza a EmailJS en el formulario de contacto y en el newsletter del footer. Detalle y
  forma de probar en `PLAN-SITIO-V2.md`.
- ✅ El formulario ahora informa el uso de los datos con enlace a privacidad, y el newsletter lleva casilla de
  consentimiento sin premarcar.
- ✅ Analítica de visitas sin cookies (Vercel Web Analytics), solo en el sitio corporativo.
- ✅ `/privacidad` corregida: decía que se usaba Google Analytics y un banner de cookies; ninguno existe.
- ✅ `npm run lint` vuelve a funcionar (0 errores).
- ⏳ **De Andrés:** `SMTP_PASS` en Vercel (Production y Preview), activar Analytics, y un mensaje de
  prueba desde vectium.cl/contacto. Mientras falte `SMTP_PASS`, las consultas se guardan en Firestore
  (`vectium_contactos`) pero no llega el aviso por correo.

## 🆕 2026-10-08 — Página "Cómo trabajamos" PUBLICADA

- ✅ **`/como-trabajamos`** en producción (commit `7550361`, verificado en vectium.cl: 200 y
  en el sitemap). Seis etapas, qué recibe el cliente y cumplimiento normativo (21.719,
  17.336, pagos directos al comercio, 19.496/20.416, aviso antes de suspender, firma y
  factura electrónicas). Enlazada en menú, footer, sitemap y desde Soluciones.
- 🔴 **Regla de contenido:** todo sale del contrato real de Huerto y Jardín
  (`vectium-comercial/proyectos/mercadohuertoyjardin/docs/GUIA-CONTRATO.md`). **No prometer** que el
  código sea del cliente (va en licencia de Vectium) ni respaldos "diarios". Si un contrato
  cambia una garantía, se cambia la página (comentario arriba de `ComoTrabajamosContent.tsx`).
- ⚠️ Las capturas con Chrome headless salen vacías en todo el sitio: las animaciones
  `useInView` no se disparan. Para revisar, navegador real bajando con el teclado.

## 🆕 2026-10-08 — Fondo continuo entre secciones (sin cortes)

Andrés reclamó (5 capturas) que al pasar de una sección a otra el color saltaba con una línea
marcada. **Causa:** cada `<section>` pintaba su fondo sólido (`bg-site-bg` / `-surface` /
`-bg-deep`) y la aurora se recortaba en su borde. **Arreglo, todo en `site-motion.css`
(bloque "FONDO CONTINUO") y dos clases nuevas (`site-hero-veil`, `site-brand-moment`):**
- Secciones `bg` y `surface` transparentes sobre un fondo único (`--site-page-bg`).
- Zonas profundas (cabeceras, Tecnología, footer) se **funden arriba y abajo** con curva suave
  de 5 paradas (una rampa lineal se ve como mancha gris).
- Aurora, retículas y el velo de la cabecera se desvanecen en los bordes.
- **BrandMoment en tema claro = panel oscuro redondeado con margen**, no banda fundida: una
  banda negra no puede fundirse en blanco sin un gris sucio y dejaba su texto ilegible.
- **Medido** (salto de luminosidad entre filas en cada borde, 0-255, 4 páginas × 2 temas, por
  CDP con `localStorage.theme`): oscuro **27,2 → 1,0**; claro **232,7 → 0,7**.
  Para repetir la medición: `scripts/medir_uniones.py` (instrucciones en su docstring).

### Lo que sigue del sitio (de la lista de Andrés, 2026-10-08)
- [x] **Formulario de contacto:** resuelto el 2026-10-12 (ver arriba); falta `SMTP_PASS` y mergear.
- [ ] **Vulnerabilidades: ahora son 37** (3 críticas, 20 altas) según GitHub al 2026-10-08.
      Ver §3 abajo; no actualizar a ciegas (Farmateca en producción).
- [ ] Más proyectos en `/proyectos`, herramientas y animaciones (después).
- [ ] Palabra clave "La Serena" en `layout.tsx`: decir que se opera desde ahí está bien; una
      dirección física, no.

---

## ✅ BLOQUE 0 — Resuelto (2026-08-14)

- [x] **Factura electrónica.** Andrés confirmó que **sí se puede emitir**: las opciones están
      habilitadas en el SII. Queda un tema de **centralización del certificado digital por
      computador**, que verá con Joaquín. **No bloquea vender**: si el primer cliente pide factura,
      se resuelve antes de emitir.

---

## ✅ 1. FEEDBACK DE DISEÑO — APLICADO (2026-08-14)

Andrés revisó el sitio en local, pidió tres cosas y las tres están hechas y verificadas.

- [x] **Más color, degradados y animación.** El sitio se caía después del hero. Se creó una capa
      de movimiento (`src/styles/site-motion.css` + `components/site/`): aurora de fondo por
      sección, halo que sigue al cursor en las tarjetas, titulares palabra por palabra, barra de
      progreso de lectura, contador de cifras, y los chips del stack iluminándose con el color de
      marca real de cada tecnología. **Toda la paleta sale de los tokens `--site-accent*`**: no se
      inventó ni un color.
- [x] **Tema oscuro por defecto.** `SiteThemeProvider` → `defaultTheme="dark"`. `enableSystem`
      queda en `false` a propósito: si no, el SO del visitante pisaría el default.
- [x] **Responsive impecable.** Auditado por medición en **8 rutas × 5 anchos**
      (320/390/768/1024/3440) = 40 combinaciones, **todas en 0px de desborde**. Se corrigieron 4
      desbordes reales; el peor era el `<input>` del newsletter del footer (sin `min-w-0`, un item
      flex no baja de su ancho intrínseco), que ensanchaba el documento en **todas** las páginas.
- [x] **Énfasis en Gestionala** (ver bloque 6).

> ⚠️ **La capa visual NO toca `globals.css`.** Vive en un archivo aparte y **todas** sus reglas
> cuelgan de `.site-motion`, clase que pone solo `SiteChrome`, que ya retorna temprano en
> `/farmateca/*`. La hoja igual se descarga en esas rutas (Next empaqueta el CSS por ruta), así que
> **el aislamiento es el scope, no el archivo**. Si agregas una regla ahí, arráncala con
> `.site-motion`. Verificado: 0 nodos `.site-motion` / `.site-aurora` / `.site-card` en Farmateca.

---

## ✅ 2. PR #3 — MERGEADO Y VERIFICADO EN PRODUCCIÓN (2026-08-14)

Andrés revisó el preview, aprobó, y se mergeó. Verificado **contra `vectium.cl`**, no contra local:

- Las **10 rutas** responden 200, incluidas `/farmateca` y `/farmateca/web`.
- Copy nuevo del hero arriba · Farmateca fuera de la bajada · Gestionala destacada ·
  isologo cromado · capa de movimiento · **tema oscuro por defecto sin `localStorage`**.
- Assets nuevos sirviéndose: `isologo-3d.webp` (104KB), `isologo-3d.png`, `og-image.png`,
  `projects/gestionala/isotipo.png`.
- **0px de desborde** en el home de producción.
- 🔴 **Farmateca intacta en producción:** 0 nodos `.site-motion` / `.site-aurora` /
  `.site-card` / barra de progreso en `/farmateca`, y su contenido propio renderiza.

---

## ✅ 3. Marca: el favicon plano ES correcto — no hay nada que redibujar

> 🔴 **Corrección (2026-08-14).** Una versión anterior de este documento decía que el isologo
> cromado y el plano eran **marcas distintas**, y que el favicon había que redibujarlo. **Era
> falso.** Se compararon los dos isotipos lado a lado: ambos son el **mismo Sierpinski** —
> triángulo grande, tres subtriángulos con el centro hueco y el hueco invertido central. Lo
> que el cromado agrega son **biseles, sombreado 3D y un filo** que remarca el triángulo
> central; eso se leyó como "un lazo entrelazado" y no lo es.

Consecuencia: **el favicon plano que ya está instalado es la marca correcta**, solo que en su
versión plana. No hay que redibujar nada.

- [x] **Favicon verificado (2026-08-14).** `favicon.ico`, `icon-256.png` y
      `apple-touch-icon.png` son **byte por byte idénticos** a los del paquete original
      (`_entrada.local.design/vectium-icons/paquete-iconos/marca/favicon/`), y **lo que sirve
      `vectium.cl` es idéntico al repo** (comparado por md5 contra producción). Ya está puesto.
- [x] El paquete trae además `favicon-16/32/48/64/128/256.png` por si alguna vez se necesita
      declarar tamaños explícitos.

- [ ] 🔲 **`StructuredData.tsx`** declara `logo: "https://vectium.cl/logo.png"` (el plano). Como
      es la misma marca, **no es un error** — solo es la versión plana. Cambiarlo al cromado es
      opcional y estético; para buscadores un logo plano sobre fondo neutro suele rendir mejor.

> ⚠️ **El render 3D sigue sin servir como favicon**, y eso no cambia: a 16-32px los degradados
> metálicos se convierten en una mancha gris y el wordmark incrustado es ilegible. El plano es
> lo correcto ahí, por diseño y no por falta de asset.

---

## 4. (histórico) Revisar y mergear el PR #3

- [ ] Abrir el **preview de Vercel** del PR (lo genera solo al abrir el PR).
- [ ] Home: hero con retícula 3D, 4 servicios, cifras, stack, contacto.
- [ ] Probar el **selector de tema** (esquina del nav) en claro y oscuro.
      Ahora **abre en oscuro** por defecto; comprobar que el toggle a claro se recuerda al recargar.
- [ ] Las 7 internas: `/soluciones` `/proyectos` `/sobre-nosotros` `/contacto` `/faq`
      `/privacidad` `/terminos`.
- [ ] **Los 3 destacados del home**: Farmateca, resto-web y **Gestionala**. Que los tres enlaces
      abran (los dos externos van a Vercel).
- [ ] **Mirarlo en el iPad y en el celular.** El responsive quedó medido en 0px de desborde de
      320px a 3440px, pero el juicio visual es tuyo.
- [ ] **Comprobar que Farmateca no se movió**: `/farmateca` y `/farmateca/web`.
      *(Verificado por código y por render, pero es producción con usuarios: míralo tú también.)*
- [ ] Mergear a `main` → despliega solo.

---

## ✅ BLOQUE 0b. Datos de Andrés — RESPONDIDOS y aplicados (2026-08-14)
<!-- Antes decia "## 2." y chocaba con el bloque de arriba: habia dos secciones 2. -->


- [x] **Cifras de Farmateca corregidas**: **2.994 medicamentos** (yo había publicado 2.556) y
      **450 compuestos** (el FAQ decía "200+"). 222 farmacias se confirma.
- [x] **Certificaciones** publicadas discretas al pie del stack: *Checkout Pro* (MercadoPago
      Developers) y *Claude 101* (Anthropic). Sin fechas ni códigos: son respaldo, no argumento de
      venta. Encabezado "de nuestro equipo" porque están a nombre de Andrés, no de la SpA.
- [x] **WhatsApp** `+56 9 9284 1001` en contacto y footer, con enlace `wa.me` (cambiado desde `+56 9 4933 7486` el 2026-10-08, a pedido de Andrés).
- [x] **Afirmaciones falsas eliminadas**: clientes internacionales (nunca cerró uno), plazos
      publicados, "planes de mantenimiento", soporte "24/7", demos cada 1-2 semanas.
- [x] **Sin precios publicados**, sin testimonio, sin sección de fundador — decisión de Andrés.
      El plural corporativo se mantiene y las certificaciones dicen "nuestro equipo" (con Joaquín
      eso es cierto y no expone a nadie).
- [x] **Farmateca lanzada en 2026** — el timeline ya lo reflejaba.

---

## 3. Vulnerabilidades — PR #5, mergeado a `main` el 2026-10-12

**`npm audit`: de 23 a 10. Críticas de 2 a 0; altas de 12 a 4.** Sin `--force` y sin tocar las
versiones de `firebase` ni `firebase-admin`.

- [x] **Next 16.2.9 → 16.3.8.** Es la versión mínima que cierra todos los avisos de Next, incluidas
      las ejecuciones remotas de código en la optimización de imágenes y en `next/og`.
- [x] **Transitivas dentro de su rango:** `websocket-driver` 0.7.5 (la crítica de julio), `postcss`,
      `sharp` 0.35.5, `nanoid`, `js-yaml`, `source-map-js`, `brace-expansion`, `browserslist`,
      `protobufjs`, `@fastify/busboy`.
- [x] Verificado: `tsc`, `build`, y prueba de humo en local (21 rutas de lectura, optimizador de
      imágenes en WebP y AVIF, cabeceras de seguridad). **No se probaron login ni pagos de Farmateca: los prueba Andrés en producción.**

**Lo que queda, y por qué no va en este PR:**

- [ ] **4 altas: `firebase` → `@firebase/firestore` → `@grpc/grpc-js`.** Ninguna versión de
      `firebase` lo trae corregido todavía (`npm audit` propone bajar a la 9.14, que no sirve).
      Riesgo acotado: el aviso es sobre el contexto de autenticación de gRPC, el sitio usa Firestore
      cliente desde el navegador y no expone ningún servidor gRPC. No se analizó más a fondo.
      Revisar cuando salga una versión de `firebase` que lo corrija.
- [ ] **6 moderadas: `firebase-admin` → `@google-cloud/storage` → `uuid`.** Se corrigen subiendo
      `firebase-admin` a 14.4 o más, pero eso cambia `google-gax` de versión mayor, y por ahí pasa
      el webhook de pagos de Flow. Va en un PR aparte, **con un pago de prueba en sandbox**.
- [ ] Next 16.4 (salió el 2026-10-06): sin apuro; 16.3.8 no tiene avisos abiertos.

---

## 3b. Endurecimiento pendiente (heredado del PR #1 de junio, cerrado el 2026-10-12)

El PR #1 solo agregaba un documento (`PENDIENTES_WEB.md`). Su punto crítico, las reglas de Firestore
que dejaban auto-otorgarse premium, **está resuelto desde el 30-06** (`firestore.rules`). Sigue abierto:

- [ ] **Autorización en dos rutas de Farmateca:** `/api/farmateca/flow/subscribe` y
      `/api/farmateca/revenuecat/check` aceptan el `uid` que manda el navegador, sin verificar el
      token de Firebase de quien llama. Toca pagos: con OK de Andrés y prueba en sandbox.
- [ ] `verifyFlowSignature` compara con `===`; pasar a `crypto.timingSafeEqual`.
- [ ] Regla de `feedback` en Firestore: cualquier usuario con sesión puede leer todo el feedback.
- [ ] CSP: no hay. Partir en modo `report-only`.
- [ ] Términos, sección 5 ("tal cual", "no garantizamos"): revisar contra el Estatuto Pyme y contra
      lo que promete `/como-trabajamos`.

---

## ✅ 4. Links y presencia — RESUELTO (2026-08-14)

- [x] **GitHub** apunta a `github.com/Vectium-SpA` (antes `github.com/vectium`, inexistente).
- [x] **LinkedIn eliminado** de contacto y footer: no existe la página y el `href="#"` era un link
      muerto. Vuelve cuando exista la cuenta. Instagram tampoco entra por ahora.
- [x] **Newsletter conectado**: era `onSubmit={(e) => e.preventDefault()}` y no hacía nada con el
      correo. Ahora usa EmailJS (la misma config del formulario de contacto, sin variables nuevas),
      con estado de envío, aviso de éxito/error y línea de consentimiento con la baja (art. 28 B).
- [ ] 🔲 **Crear LinkedIn e Instagram de empresa** cuando Andrés los tenga, y devolver los íconos.

---

## 5. Íconos propios — parcialmente hecho

- [x] **Supabase y MercadoPago sumados al stack** con sus kits de marca oficiales, servidos desde
      `public/logos/`. No se inlinean ni se monocromatizan: son marcas registradas. MercadoPago
      alterna a su versión "pluma" (blanca) en tema oscuro, porque su wordmark azul sería ilegible.
- [ ] 🔲 **Decidir si se reemplaza Lucide** por los 130 íconos propios del paquete `vectium-icons`.
      Criterio de Andrés: solo donde corresponda y donde haga ver más profesional la plataforma —
      no un reemplazo mecánico.
- [ ] 🔲 Usar los contenedores de `marca/enlaces/` para links a plataformas externas, pegando
      dentro el SVG **oficial** de cada una.

---

## ✅ 6. Gestionala (mypyme) — ÉNFASIS APLICADO (2026-08-14)

Andrés pidió darle más peso al proyecto de `C:\Cariolaspace\Vectium\productos\gestionala`. Estaba como el más débil de los tres
destacados: nombre genérico ("Gestión para Pymes"), **sin enlace y sin imagen**.

- [x] **Se publica con su marca real: "Gestionala".** Fuente: `C:\Cariolaspace\Vectium\productos\gestionala\docs\10-marca-gestionala.md`,
      que es el documento de identidad del producto. ⚠️ **"mypyme" es solo el identificador
      TÉCNICO** (repo GitHub, proyecto Supabase `igpplasotoshtuwbdzmf`, proyecto Vercel
      `mypyme-blond`, planes de Flow) y **no se cambia** — cambiarlo rompe cosas.
- [x] **Enlace público:** `https://mypyme-blond.vercel.app`. Verificado con `curl` → **200**, y es
      una landing pública real ("Gestionala — POS, caja e inventario para tu negocio"), no un muro
      de login.
- [x] **Isotipo real** copiado desde `C:\Cariolaspace\Vectium\productos\gestionala\public\brand\icon-512.png` →
      `public/projects/gestionala/isotipo.png` (+ el isologo con texto, por si se necesita).
- [x] **Sumado a los 3 destacados del home**, que antes solo tenían Farmateca y resto-web. La
      grilla pasó de 2 a 3 columnas.
- [x] Descripción real y verificada contra el repo: POS, caja, inventario, flujo de caja, PWA
      offline, códigos de barras por cámara, OCR, multi-rubro.

- [ ] 🔲 **Queda su estado en "En desarrollo", NO "En producción".** Está desplegado y funcionando,
      pero **no tiene comercios usándolo** (0 usuarios). Afirmar adopción que no existe es Ley
      19.496 art. 28. Cambiarlo recién cuando haya un cliente real.
- [ ] ⚠️ **RIESGO VIVO: el Supabase de mypyme se auto-pausa por inactividad** (free tier). Hoy está
      `ACTIVE_HEALTHY`, pero si se pausa, el enlace publicado desde vectium.cl lleva a una app
      rota. Si el sitio va a apuntar ahí de forma permanente, hay que **revisarlo periódicamente**
      o sacar el enlace. Se restaura con `restore_project` (2–3 min).

---

## 7. resto-web — el otro frente

- [ ] **Mandar los ~10 mensajes de WhatsApp** de la Lista-Ataque Tanda 1.
      *Esto es lo único que hace avanzar el negocio hoy; el resto es infraestructura.*
- [ ] **Subdominio `reservas.vectium.cl`** (Track A, en `resto-web/docs/PENDIENTES.md` Bloque 5).
      4 de los 5 pasos son tuyos, en el Vercel de `vectiumspa@gmail.com`.
- [ ] ⚠️ **Ojo con la decisión de `<restaurante>.vectium.cl`.** Hay un **wildcard `*.vectium.cl`**
      que hoy manda todo a vectium-web (verificado: un subdominio inventado resuelve a IPs de
      Vercel). Como resto-web vive en **otro team**, cada cliente nuevo necesitaría verificación
      de dominio. Eso empuja al **Track B: mover resto-web al team Vectium-SpA**, y ahí hay que
      **rotar el token de MercadoPago ANTES** — reabre la auditoría de seguridad.
- [ ] **Seña real de MercadoPago con plata de verdad** (pack COMPLETO). Sandbox ya pasó.

---

## Anotado, sin acción por ahora

- El `<body>` del layout raíz sigue con `bg-vectium-white`. Es **a propósito**: es el fondo neutro
  compartido con Farmateca. El tema corporativo lo cubre con `SiteChrome`.
- La sección de stack sigue mostrando Firebase y Google Cloud. **Correcto**: Farmateca y este
  mismo sitio corren sobre Firebase.
- El repo `vectium-comercial` tiene un snapshot de documentación que se desactualiza en silencio.
  Si tocas docs de resto-web: `sync-docs.ps1` + `vercel deploy --prod`.

---

## Reglas que no se rompen

1. **Nada de trayectoria inventada.** Vectium SpA se constituyó el **09-12-2025**: no hay años de
   experiencia de la empresa, ni proyectos entregados, ni cartera de clientes. La experiencia
   previa es **de Andrés**, y así se dice. (Ley 19.496 art. 28.)
2. **Ningún proyecto nombra a la empresa cliente.** Se describe el problema y el stack.
3. **Farmateca no se toca.** `/farmateca/*` está en producción. `globals.css`, el layout raíz,
   `package.json` y `next.config.js` son zona compartida: avisar antes.
4. **La clase `.dark` es de Farmateca.** Lo corporativo usa `data-theme` + variante `site-dark`.
5. **Nunca `push` directo a `main`.** Auto-despliega y el Vercel de este proyecto está en la
   cuenta `vectiumspa@gmail.com`, fuera del alcance de Claude. Siempre rama + PR.
6. **Toda regla de `site-motion.css` arranca con `.site-motion`.** Ese scope es lo único que
   mantiene la capa visual fuera de Farmateca: el archivo igual se descarga en `/farmateca/*`
   porque Next empaqueta el CSS por ruta. Una sola regla suelta se filtra a producción.
7. **La marca visible de `mypyme` es "Gestionala".** "mypyme" es el identificador técnico (repo,
   Supabase, Vercel, planes de Flow) y no se cambia. En el sitio nunca aparece "mypyme".
8. **Ningún proyecto se anuncia "En producción" sin usuarios reales.** Gestionala está desplegada
   y funcionando, pero con 0 comercios usándola: va como "En desarrollo" hasta que haya uno.
