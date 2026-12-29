# vectium-web — Sitio web corporativo Vectium SpA

> ▶️ **Para retomar, leer primero `ESTADO.md`**: estado al 2026-11-12 (antes de la mudanza al Mac),
> pendientes, conexiones y cómo reconectar. El plan del sitio sigue en `PLAN-SITIO-V2.md`.

> 📦 **Reubicado el 2026-10-26 (PC de Andrés).** Este repo vive en `C:\Cariolaspace\Vectium\productos\vectium-web` (antes `C:\Cariolaspace\Vectium\vectium-web`).
> C:\ quedó en 3 carpetas que reflejan GitHub: `C:\Cariolaspace\CariolaFlex` (personal), `C:\Cariolaspace\Vectium`
> (`productos`, `clientes`, `catalogo`, `sistema`) y `C:\Cariolaspace\CariolaConfig` (configuración, antes `C:\CariolaDev`).
> Las rutas de este repo ya se actualizaron; si aparece una ruta vieja, es un resto: corregirla.
> Plan y bitácora: `C:\Cariolaspace\CariolaConfig\Cariolaspace\PLAN-REORGANIZACION-C.md`.


## Proyecto
Sitio web corporativo en vectium.cl que incluye landing de Vectium y la plataforma web de Farmateca.
- **Dominio**: www.vectium.cl
- **Deploy**: Vercel (automático desde rama main)
- **Repo**: https://github.com/Vectium-SpA/vectium-web (rama: main)

## Stack
- Next.js 16 + React 19 + TypeScript
- Tailwind CSS v4
- Framer Motion (animaciones)
- Firebase (auth + Firestore)
- RevenueCat por REST API desde el servidor (`/api/farmateca/revenuecat/check`), entitlement `'premium'`. El paquete `@revenuecat/purchases-js` está instalado pero no se usa
- Zustand (estado global)
- Vercel (hosting + edge functions)

## Comandos frecuentes
```bash
npm run dev        # servidor local desarrollo
npm run build      # build producción
npm run lint       # lint
npx tsc --noEmit   # verificar tipos TypeScript
vercel --prod      # deploy a producción (requiere login vercel)
```

## Estructura de rutas (`src/app/`)
Todo lo corporativo está en `src/app/(sitio)/`: ahí se cargan sus letras, estilos, barra y pie. Farmateca queda fuera y no
los descarga. `(sitio)` no aparece en la dirección.
- `/` Inicio · `/soluciones` · `/clientes` (`#kiuw`, `#mhj`, `#yoyos` entran a cada uno) · `/cotizar` (acepta `?asunto=`)
- `/soluciones/resto-web` — Solución para restaurantes, fuera del menú. No se presenta como demo viva
- `/como-trabajamos` — Cómo trabajamos (la enlaza la FAQ)
- `/proyectos`, `/contacto`, `/contacto/gracias` y `/sobre-nosotros` redirigen (`next.config.js`)
- `/diagnostico` — Diagnóstico del negocio: asistente que se adapta al rubro y recomienda módulos. Envía a `/api/diagnostico` (Firestore + aviso por correo). Rubros, problemas, módulos, preguntas, rubros por zona (`ZONAS`) y las pantallas de «cómo es tu negocio» (`PANTALLAS_NEGOCIO`) viven en `src/lib/diagnostico/datos.ts`; las 16 regiones y 346 comunas en `territorio.ts` (generado, no se edita a mano); el motor en `motor.ts`. La región se sugiere por IP con `/api/ubicacion` (encabezados de Vercel; en local se simulan con `-H "x-vercel-ip-country: CL" -H "x-vercel-ip-country-region: AT"`). Para ampliar listas se toca solo `datos.ts` y después se corre `node scripts/cruce-diagnostico.mts` (falla si algo apunta a un id que no existe). Si cambian los ids de categorías, subir la versión de la clave `vectium-diagnostico-vN` en `Asistente.tsx`. Para probar la ruta sin guardar ni enviar correos: un POST con el campo trampa `website` lleno valida y corta (200 = válido, 400 = inválido)
- `/faq` — Preguntas frecuentes
- `/privacidad` — Política de privacidad Vectium
- `/terminos` — Términos de uso Vectium
- `/eliminacion-de-datos` — la exige Meta; se enlaza desde Privacidad
- `/farmateca/` — Landing Farmateca (pricing, features, docs, etc.)
- `/farmateca/privacy` — Política de privacidad Farmateca
- `/farmateca/terms` — Términos Farmateca
- `/farmateca/web` — Plataforma web Farmateca (app real)

- `/en/…` — la versión en inglés de todo lo de Vectium (no de Farmateca)

## Sitio nuevo (`src/sitio/`)
- **El texto sale del servidor** (`paginas/*.tsx`); el movimiento se suma después. `piezas/Pelicula.tsx` arma las tarjetas y su
  espacio de scroll; `motor/pelicula.ts` las mueve; `motor/escenas/` tiene la escena de cada página.
- `motor/webgl.js` es el motor 3D propio (WebGL2), en Inicio y Cotizar. Sin WebGL2 quedan las fotos de `public/sitio/fijo/`.
- **Estilos:** todo cuelga de `.vx` (`estilos/`). Nada en `html` ni `:root`, que Farmateca comparte. El tema es `data-theme`.
- `[data-lectura]` en `.vx` = texto corrido: sin JavaScript, si el motor falla, o con «Leer la página sin animación» (primer Tab).
- Las cuatro páginas llevan los dos idiomas juntos en `textos/*.ts` y reciben `idioma`. No usan `t()`.
- `equipos.ts`: cómo se nombran y miden los equipos. `mundos.ts`: colores y paneles de los tres clientes.
- Paso entre páginas con el triángulo: `marco/paso.ts` (View Transitions).
- **El panel de cada cliente por dentro** (`paneles/`): `kiuw.json`, `mhj.json` y `yoyos.json` tienen las láminas con su texto en los dos
  idiomas; las imágenes van en `public/sitio/paneles/<cliente>/`. `Recorrido.tsx` es el visor y `abrir.ts` lo abre desde cualquier parte.
  Las ocho pestañas de la tablet salen de `tabs` en `mundos.ts`. `cruce-idioma.mts` revisa textos, imágenes y pestañas.
- Esas capturas llevan **solo datos inventados** y salen de copias sin conexión. Nunca subir una captura del panel real de un cliente.
- Para comparar antes y después: `scripts/revision/medir.py` y `comparar.py` (Playwright en `~/.venvs/cariola`).

## Español e inglés
- En las páginas de apoyo, los componentes se escriben en español con `t("Texto")` (`useTraductor`, en `src/lib/idioma/contexto.tsx`). El
  inglés está en `src/lib/idioma/en/`: `marco.ts` (página 404), `sitio.ts` y `diagnostico.ts`. La clave es la frase
  en español: **si cambia la frase, cambia la clave**. Enlaces internos: `Enlace` (`src/lib/idioma/Enlace.tsx`).
- Después de tocar textos: `node scripts/cruce-idioma.mts` (falla si falta alguno). Para detener el build ante
  un faltante: `I18N_ESTRICTO=1 npm run build`.
- Página nueva: agregarla a `RUTAS` (`src/lib/idioma/rutas.ts`), crear su `page.tsx` en `src/app/(sitio)/en/(apoyo)/` y sumarla a
  `sitemap.ts`. `lang`, canonical y hreflang salen de `rutas.ts` y `metadatos.ts`.
- `/privacidad`, `/terminos` y `/eliminacion-de-datos` tienen su traducción aparte (`src/app/(sitio)/en/(apoyo)/privacy`, `terms` y `data-deletion`): se cambian juntas.

## Archivos clave
- `src/app/layout.tsx` — layout raíz
- `src/app/globals.css` — estilos globales
- `src/app/farmateca/` — todo el módulo Farmateca web
- `src/components/` — componentes compartidos
- `src/lib/` — utilidades, Firebase config, RevenueCat
- `src/lib/contacto/` — envío de correos por SMTP (`correo.ts`), registro en Firestore (`registro.ts`) y plantillas HTML con logo de todos los correos del sitio (`plantillas.ts`: diagnóstico, cotización, contacto y boletín). Todo lo que escribe la persona pasa por `escapar()`, y las respuestas automáticas no repiten nada de lo que escribió. Logo de correo: `public/email/logo-vectium.png`
- `.env.local` — variables de entorno (NO commitear)
- `next.config.js` — config Next.js
- `.vercel/` — config Vercel local

## Variables de entorno necesarias (`.env.local`)
Ver `.env.example` para la lista completa y `traspasos/historial-estado.md` §2 para qué hay en Vercel y en `.env.local`.
Las críticas son la config de Firebase, `FIREBASE_ADMIN_SERVICE_ACCOUNT`, `REVENUECAT_SECRET_KEY`, las de Flow y `SMTP_PASS`.

## Notas importantes
- RevenueCat entitlement debe ser `'premium'` (mismo que la app móvil)
- El módulo `/farmateca/web` contiene la app web real de Farmateca
- Deploy automático en cada push a main vía Vercel
- Tailwind v4 usa `@theme` en CSS en vez de `tailwind.config.ts`
