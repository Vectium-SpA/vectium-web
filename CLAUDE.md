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
- `/` — Home corporativo Vectium
- `/sobre-nosotros` — Quiénes somos
- `/soluciones` — Servicios
- `/soluciones/resto-web` — Solución para restaurantes
- `/como-trabajamos` — Cómo trabajamos
- `/proyectos` — Portafolio
- `/contacto` — Formulario de contacto
- `/diagnostico` — Diagnóstico del negocio: asistente que se adapta al rubro y recomienda módulos. Envía a `/api/diagnostico` (Firestore + aviso por correo). Rubros, problemas, módulos, preguntas, rubros por zona (`ZONAS`) y las pantallas de «cómo es tu negocio» (`PANTALLAS_NEGOCIO`) viven en `src/lib/diagnostico/datos.ts`; las 16 regiones y 346 comunas en `territorio.ts` (generado, no se edita a mano); el motor en `motor.ts`. La región se sugiere por IP con `/api/ubicacion` (encabezados de Vercel; en local se simulan con `-H "x-vercel-ip-country: CL" -H "x-vercel-ip-country-region: AT"`). Para ampliar listas se toca solo `datos.ts` y después se corre `node scripts/cruce-diagnostico.mts` (falla si algo apunta a un id que no existe). Si cambian los ids de categorías, subir la versión de la clave `vectium-diagnostico-vN` en `Asistente.tsx`. Para probar la ruta sin guardar ni enviar correos: un POST con el campo trampa `website` lleno valida y corta (200 = válido, 400 = inválido)
- `/faq` — Preguntas frecuentes
- `/privacidad` — Política de privacidad Vectium
- `/terminos` — Términos de uso Vectium
- `/farmateca/` — Landing Farmateca (pricing, features, docs, etc.)
- `/farmateca/privacy` — Política de privacidad Farmateca
- `/farmateca/terms` — Términos Farmateca
- `/farmateca/web` — Plataforma web Farmateca (app real)

- `/en/…` — la versión en inglés de todo lo de Vectium (no de Farmateca)

## Español e inglés
- Los componentes se escriben en español con `t("Texto")` (`useTraductor`, en `src/lib/idioma/contexto.tsx`). El
  inglés está en `src/lib/idioma/en/`: `marco.ts` (menú y pie), `sitio.ts` y `diagnostico.ts`. La clave es la frase
  en español: **si cambia la frase, cambia la clave**. Enlaces internos: `Enlace` (`src/lib/idioma/Enlace.tsx`).
- Después de tocar textos: `node scripts/cruce-idioma.mts` (falla si falta alguno). Para detener el build ante
  un faltante: `I18N_ESTRICTO=1 npm run build`.
- Página nueva: agregarla a `RUTAS` (`src/lib/idioma/rutas.ts`), crear su `page.tsx` en `src/app/en/` y sumarla a
  `sitemap.ts`. `lang`, canonical y hreflang salen de `rutas.ts` y `metadatos.ts`.
- `/privacidad` y `/terminos` tienen su traducción aparte (`src/app/en/privacy` y `terms`): se cambian juntas.

## Archivos clave
- `src/app/layout.tsx` — layout raíz
- `src/app/globals.css` — estilos globales
- `src/app/farmateca/` — todo el módulo Farmateca web
- `src/components/` — componentes compartidos
- `src/lib/` — utilidades, Firebase config, RevenueCat
- `src/lib/contacto/` — envío de correos por SMTP (`correo.ts`), registro en Firestore (`registro.ts`) y plantillas HTML con logo de todos los correos del sitio (`plantillas.ts`: diagnóstico, contacto y boletín). Todo lo que escribe la persona pasa por `escapar()`, y las respuestas automáticas no repiten nada de lo que escribió. Logo de correo: `public/email/logo-vectium.png`
- `.env.local` — variables de entorno (NO commitear)
- `next.config.js` — config Next.js
- `.vercel/` — config Vercel local

## Variables de entorno necesarias (`.env.local`)
Ver `.env.example` para la lista completa y `ESTADO.md` §2 para qué hay en Vercel y en `.env.local`.
Las críticas son la config de Firebase, `FIREBASE_ADMIN_SERVICE_ACCOUNT`, `REVENUECAT_SECRET_KEY`, las de Flow y `SMTP_PASS`.

## Notas importantes
- RevenueCat entitlement debe ser `'premium'` (mismo que la app móvil)
- El módulo `/farmateca/web` contiene la app web real de Farmateca
- Deploy automático en cada push a main vía Vercel
- Tailwind v4 usa `@theme` en CSS en vez de `tailwind.config.ts`
