"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Enlace as Link } from "@/lib/idioma/Enlace";
import { ArrowLeft, ArrowRight, Check, MapPin, MessageCircle, Search, Send } from "lucide-react";
import {
  CATEGORIAS,
  GRUPOS,
  HERRAMIENTAS,
  HERRAMIENTAS_CON_NOMBRE,
  LOCALES,
  MAX_BUSQUEDAS,
  MAX_PROBLEMAS,
  PANTALLAS_NEGOCIO,
  PLAZOS,
  PRESENCIA_ACTIVA,
  SISTEMAS,
  TRABAJADORES,
  VENDE_EMPRESAS,
  ZONAS,
  type Opcion,
} from "@/lib/diagnostico/datos";
import {
  buscarProblemas,
  buscarRubros,
  categoriaPorId,
  detallesPara,
  formatearRut,
  filtrarRubros,
  modulosRecomendados,
  separarModulos,
  normalizar,
  opcionesVisibles,
  origenDesdeEnlace,
  problemasOrdenados,
  problemasSugeridos,
  respuestasNegocioVigentes,
  regionPorId,
  rubrosDeLaZona,
  type Respuestas,
} from "@/lib/diagnostico/motor";
import { FUERA_DE_CHILE, REGIONES } from "@/lib/diagnostico/territorio";
import { useTraductor } from "@/lib/idioma/contexto";

/**
 * Asistente de vectium.cl/diagnostico.
 *
 * Una pregunta (o un grupo chico) por pantalla. Las pantallas de detalle
 * dependen de los problemas marcados, así que la lista de pasos se recalcula
 * con cada respuesta. El avance se guarda en el navegador (sessionStorage no:
 * localStorage, para sobrevivir a cerrar la pestaña en el celular) y se borra
 * al enviar.
 */

const WHATSAPP = "https://wa.me/56992841001";
// v4: se sumaron las pantallas de «cómo es tu negocio» (v3: región y comuna).
const CLAVE = "vectium-diagnostico-v4";

/** Desde cuántas opciones una lista muestra su buscador. */
const LISTA_LARGA = 10;

const VACIAS: Respuestas = {
  negocio: "",
  razonSocial: "",
  rut: "",
  region: "",
  comuna: "",
  categoria: "",
  rubro: "",
  rubroOtro: "",
  trabajadores: "",
  locales: "",
  vendeEmpresas: "",
  herramientas: [],
  sistemaCual: "",
  presenciaActiva: "",
  sobreNegocio: {},
  problemas: [],
  detalles: {},
  plazo: "",
  busquedas: [],
};

interface Contacto {
  nombre: string;
  email: string;
  telefono: string;
  consentimiento: boolean;
  website: string;
}

const CONTACTO_VACIO: Contacto = { nombre: "", email: "", telefono: "", consentimiento: false, website: "" };

const campo =
  "mt-1.5 w-full rounded-xl border border-site-border bg-site-surface px-4 py-3 text-sm text-site-ink-strong placeholder:text-site-muted focus:border-site-accent focus:bg-site-bg focus:outline-none focus:ring-1 focus:ring-site-accent";

/** Para seguir una frase. El «I» del inglés va siempre en mayúscula. */
const enMinuscula = (s: string) => (/^I\b/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));

// ─── Piezas de interfaz ──────────────────────────────────────────────────────

function Pregunta({ titulo, ayuda, children }: { titulo: string; ayuda?: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-4">
      <legend className="font-site-serif text-xl font-semibold text-site-ink-strong sm:text-2xl">{titulo}</legend>
      {ayuda && <p className="text-sm text-site-muted">{ayuda}</p>}
      {children}
    </fieldset>
  );
}

function OpcionBoton({
  activa,
  onClick,
  children,
  descripcion,
  multiple,
}: {
  activa: boolean;
  onClick: () => void;
  children: React.ReactNode;
  descripcion?: string;
  multiple?: boolean;
}) {
  return (
    <button
      type="button"
      role={multiple ? "checkbox" : "radio"}
      aria-checked={activa}
      onClick={onClick}
      className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
        activa
          ? "border-site-accent bg-site-accent/10 text-site-ink-strong"
          : "border-site-border bg-site-bg text-site-ink hover:border-site-accent/60"
      }`}
    >
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border ${
          multiple ? "rounded" : "rounded-full"
        } ${activa ? "border-site-accent bg-site-accent text-site-bg" : "border-site-muted-dim"}`}
      >
        {activa && <Check size={12} strokeWidth={3} />}
      </span>
      <span>
        <span className="font-medium">{children}</span>
        {descripcion && <span className="mt-0.5 block text-xs text-site-muted">{descripcion}</span>}
      </span>
    </button>
  );
}

function Unica({ opciones, valor, onChange }: { opciones: Opcion[]; valor: string; onChange: (v: string) => void }) {
  const t = useTraductor();
  return (
    <div role="radiogroup" className="grid gap-2 sm:grid-cols-2">
      {opciones.map((o) => (
        <OpcionBoton key={o.id} activa={valor === o.id} onClick={() => onChange(o.id)}>
          {t(o.texto)}
        </OpcionBoton>
      ))}
    </div>
  );
}

function Buscador({
  valor,
  onChange,
  placeholder,
  etiqueta,
}: {
  valor: string;
  onChange: (v: string) => void;
  placeholder: string;
  etiqueta: string;
}) {
  return (
    <label className="relative block">
      <span className="sr-only">{etiqueta}</span>
      <Search
        size={16}
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-site-muted"
      />
      <input
        type="search"
        value={valor}
        maxLength={60}
        onChange={(e) => onChange(e.target.value)}
        className={`${campo.replace("mt-1.5 ", "")} pl-11`}
        placeholder={placeholder}
        autoComplete="off"
      />
    </label>
  );
}

function SinResultados({ busqueda, children }: { busqueda: string; children: React.ReactNode }) {
  const t = useTraductor();
  return (
    <p className="rounded-xl border border-dashed border-site-border p-4 text-sm text-site-muted" aria-live="polite">
      {t("No encontramos «")}{busqueda.trim()}». {children}
    </p>
  );
}

// ─── Asistente ───────────────────────────────────────────────────────────────

/** El avance guardado, si existe. Solo corre en el navegador (ver AsistenteCliente). */
function leerGuardado(): { r: Respuestas; paso: number } {
  // El origen del enlace (?origen=qr) se toma la primera vez; un avance
  // guardado conserva el suyo.
  const origen = origenDesdeEnlace(window.location.search);
  try {
    const guardado = localStorage.getItem(CLAVE);
    if (guardado) {
      const datos = JSON.parse(guardado) as { r?: Respuestas; paso?: number };
      const r = { ...VACIAS, ...datos.r };
      return { r: { ...r, origen: r.origen ?? origen }, paso: typeof datos.paso === "number" ? datos.paso : 0 };
    }
  } catch {
    /* sin almacenamiento o dato corrupto: se parte de cero */
  }
  return { r: { ...VACIAS, origen }, paso: 0 };
}

export function Asistente() {
  const t = useTraductor();
  const [inicial] = useState(leerGuardado);
  const [r, setR] = useState<Respuestas>(inicial.r);
  const [paso, setPaso] = useState(inicial.paso);
  const [verMas, setVerMas] = useState(false);
  // Lo escrito en el buscador de la pantalla actual. Se limpia al cambiar de paso.
  const [busqueda, setBusqueda] = useState("");
  // El aviso de RUT inválido aparece al salir del campo, no mientras se escribe.
  const [rutTocado, setRutTocado] = useState(false);
  // La región que se marcó sola según la conexión (para avisarlo en pantalla).
  const [sugerida, setSugerida] = useState<string | null>(null);
  const [contacto, setContacto] = useState<Contacto>(CONTACTO_VACIO);
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Al cambiar de paso se vuelve al inicio del asistente, no al de la página:
  // en celular la cabecera ocupa toda la pantalla.
  const arriba = useRef<HTMLDivElement>(null);
  const subir = () => arriba.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  // Al enviar, encuadrar el mensaje de éxito: el botón queda abajo y, sin
  // esto, la persona ve el pie de página y no sabe si se envió.
  useEffect(() => {
    if (enviado) subir();
  }, [enviado]);

  // Sin región elegida, se sugiere la de la conexión (Vercel la deduce de la
  // IP). Si falla o no hay dato, la persona la elige igual.
  useEffect(() => {
    if (inicial.r.region) return;
    let vigente = true;
    fetch("/api/ubicacion")
      .then((res) => (res.ok ? res.json() : {}))
      .then((u: { region?: string }) => {
        const sugerencia = u.region;
        if (!vigente || !sugerencia || !regionPorId(sugerencia)) return;
        setR((prev) => (prev.region ? prev : { ...prev, region: sugerencia, comuna: "" }));
        setSugerida(sugerencia);
      })
      .catch(() => {
        /* sin sugerencia */
      });
    return () => {
      vigente = false;
    };
  }, [inicial.r.region]);

  // Guardar el avance (sincroniza con un sistema externo: el almacenamiento).
  useEffect(() => {
    if (enviado) return;
    try {
      localStorage.setItem(CLAVE, JSON.stringify({ r, paso }));
    } catch {
      /* sin almacenamiento: no pasa nada */
    }
  }, [r, paso, enviado]);

  const set = <K extends keyof Respuestas>(k: K, v: Respuestas[K]) => setR((prev) => ({ ...prev, [k]: v }));

  const toggle = (k: "herramientas" | "problemas", id: string, max?: number) =>
    setR((prev) => {
      const lista = prev[k];
      if (lista.includes(id)) return { ...prev, [k]: lista.filter((x) => x !== id) };
      // "Nada en especial" excluye a las demás herramientas, y al revés.
      if (k === "herramientas") {
        const sinNada = lista.filter((x) => x !== "nada");
        return { ...prev, herramientas: id === "nada" ? ["nada"] : [...sinNada, id] };
      }
      if (max && lista.length >= max) return prev;
      return { ...prev, [k]: [...lista, id] };
    });

  // «Cómo es tu negocio»: una opción en las únicas; en las múltiples, la
  // exclusiva («Ninguno todavía») desmarca las demás y al revés.
  const marcarNegocio = (preguntaId: string, opcionId: string) =>
    setR((prev) => {
      const pregunta = PANTALLAS_NEGOCIO.flatMap((p) => p.preguntas).find((p) => p.id === preguntaId);
      if (!pregunta) return prev;
      const actuales = prev.sobreNegocio[preguntaId] ?? [];
      let nuevas: string[];
      if (!pregunta.multiple) nuevas = [opcionId];
      else if (actuales.includes(opcionId)) nuevas = actuales.filter((x) => x !== opcionId);
      else if (pregunta.opciones.find((o) => o.id === opcionId)?.exclusiva) nuevas = [opcionId];
      else nuevas = [...actuales.filter((x) => !pregunta.opciones.find((o) => o.id === x)?.exclusiva), opcionId];
      return { ...prev, sobreNegocio: { ...prev.sobreNegocio, [preguntaId]: nuevas } };
    });

  // Cambia con cada respuesta: hay preguntas que se encadenan según lo respondido.
  const detalles = useMemo(() => detallesPara(r), [r]);
  // Pregunta final: los módulos sugeridos, todos marcados hasta que la persona
  // desmarque alguno.
  const sugeridos = useMemo(() => modulosRecomendados(r.problemas), [r.problemas]);
  const seleccionados = (r.incorporar ?? sugeridos.map((m) => m.modulo.id)).filter((id) =>
    sugeridos.some((m) => m.modulo.id === id)
  );
  const alternarModulo = (id: string) =>
    set(
      "incorporar",
      seleccionados.includes(id) ? seleccionados.filter((x) => x !== id) : [...seleccionados, id]
    );
  const categoria = categoriaPorId(r.categoria);
  const region = regionPorId(r.region);
  const rutValido = !r.rut?.trim() || formatearRut(r.rut) !== null;

  // La lista de pasos depende de los problemas marcados.
  const pasos = useMemo(
    () => [
      "negocio",
      "ubicacion",
      "categoria",
      "rubro",
      "tamano",
      "herramientas",
      ...PANTALLAS_NEGOCIO.map((p) => `negocio:${p.id}`),
      "problemas",
      ...detalles.map((d) => `detalle:${d.id}`),
      "incorporar",
      "plazo",
      "resultado",
    ],
    [detalles]
  );
  const actual = pasos[Math.min(paso, pasos.length - 1)];
  const progreso = Math.round(((Math.min(paso, pasos.length - 1) + 1) / pasos.length) * 100);

  const completo = (id: string): boolean => {
    switch (id) {
      case "negocio":
        return r.negocio.trim().length >= 2 && rutValido;
      case "ubicacion":
        return r.region === FUERA_DE_CHILE || Boolean(region?.comunas.some((c) => c.id === r.comuna));
      case "categoria":
        return Boolean(categoria);
      case "rubro":
        return Boolean(categoria?.rubros.some((x) => x.id === r.rubro));
      case "tamano":
        return Boolean(r.trabajadores && r.locales && r.vendeEmpresas);
      case "herramientas":
        return r.herramientas.length > 0 && Boolean(r.presenciaActiva);
      case "problemas":
        return r.problemas.length > 0;
      case "plazo":
        return Boolean(r.plazo);
      default:
        if (id.startsWith("detalle:")) return Boolean(r.detalles[id.slice(8)]);
        if (id.startsWith("negocio:")) {
          const pantalla = PANTALLAS_NEGOCIO.find((p) => p.id === id.slice(8));
          return Boolean(
            pantalla?.preguntas.every((p) =>
              (r.sobreNegocio[p.id] ?? []).some((o) => opcionesVisibles(p, r.categoria).some((x) => x.id === o))
            )
          );
        }
        return true;
    }
  };

  // ¿Lo escrito en el buscador de esta pantalla no encontró nada?
  const sinResultado = (): boolean => {
    if (normalizar(busqueda).length < 3) return false;
    if (actual === "ubicacion" && region)
      return !region.comunas.some((c) => normalizar(c.texto).includes(normalizar(busqueda)));
    if (actual === "categoria") return buscarRubros(busqueda, t).length === 0;
    if (actual === "rubro" && categoria)
      return filtrarRubros(categoria.rubros, busqueda, t).every((x) => x.id.startsWith("otro"));
    if (actual === "problemas") return buscarProblemas(busqueda, t).length === 0;
    return false;
  };

  // Al salir de una pantalla, una búsqueda que no encontró nada se guarda para
  // el aviso a Vectium: así se sabe qué falta en las listas.
  const cambiarPaso = (delta: number) => {
    setError(null);
    // Las comunas no van: el aviso solo junta lo que falta en rubros y problemas.
    if (actual !== "ubicacion" && sinResultado()) {
      const termino = busqueda.trim().slice(0, 60);
      setR((prev) => {
        const lista = prev.busquedas ?? [];
        if (lista.length >= MAX_BUSQUEDAS || lista.some((b) => normalizar(b) === normalizar(termino))) return prev;
        return { ...prev, busquedas: [...lista, termino] };
      });
    }
    setBusqueda("");
    setPaso((p) => Math.min(Math.max(p + delta, 0), pasos.length - 1));
    subir();
  };
  const siguiente = () => cambiarPaso(1);
  const anterior = () => cambiarPaso(-1);

  // Elegir un rubro desde el buscador fija también la categoría y salta la
  // pantalla de rubros (con "Atrás" se puede revisar).
  const elegirDesdeBuscador = (categoriaId: string, rubroId: string) => {
    setR((prev) => ({ ...prev, categoria: categoriaId, rubro: rubroId, rubroOtro: "" }));
    setBusqueda("");
    setError(null);
    setPaso(pasos.indexOf("tamano"));
    subir();
  };

  const reiniciar = () => {
    setBusqueda("");
    setVerMas(false);
    setR({ ...VACIAS, origen: r.origen });
    setContacto(CONTACTO_VACIO);
    setPaso(0);
    setEnviado(false);
    try {
      localStorage.removeItem(CLAVE);
    } catch {
      /* nada */
    }
  };

  const enviar = async () => {
    setError(null);
    if (contacto.nombre.trim().length < 2 || !/^\S+@\S+\.\S+$/.test(contacto.email.trim())) {
      setError(t("Escribe tu nombre y un correo válido."));
      return;
    }
    if (!contacto.consentimiento) {
      setError(t("Para enviarlo, marca la casilla de autorización."));
      return;
    }
    setEnviando(true);
    try {
      // Solo viajan las respuestas de detalle que siguen vigentes.
      const vigentes = Object.fromEntries(
        Object.entries(r.detalles).filter(([id]) => detalles.some((d) => d.id === id))
      );
      const res = await fetch("/api/diagnostico", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          respuestas: {
            ...r,
            detalles: vigentes,
            rubroOtro: r.rubroOtro?.trim() || undefined,
            razonSocial: r.razonSocial?.trim() || undefined,
            rut: r.rut?.trim() ? formatearRut(r.rut) ?? undefined : undefined,
            sistemaCual: r.herramientas.some((h) => HERRAMIENTAS_CON_NOMBRE.includes(h))
              ? r.sistemaCual?.trim() || undefined
              : undefined,
            comuna: r.region === FUERA_DE_CHILE ? "" : r.comuna,
            sobreNegocio: respuestasNegocioVigentes(r.sobreNegocio, r.categoria),
            busquedas: r.busquedas?.length ? r.busquedas : undefined,
            incorporar: seleccionados,
            comentario: r.comentario?.trim() || undefined,
            origen: r.origen || undefined,
          },
          contacto: {
            nombre: contacto.nombre.trim(),
            email: contacto.email.trim(),
            telefono: contacto.telefono.trim(),
            consentimiento: true,
          },
          website: contacto.website,
        }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (res.ok && json?.ok) {
        setEnviado(true);
        try {
          localStorage.removeItem(CLAVE);
        } catch {
          /* nada */
        }
      } else {
        setError(t(json?.error ?? "No pudimos enviarlo. Escríbenos a contacto@vectium.cl o por WhatsApp."));
      }
    } catch {
      setError(t("No pudimos enviarlo. Revisa tu conexión o escríbenos por WhatsApp."));
    } finally {
      setEnviando(false);
    }
  };

  // ─── Pantallas ─────────────────────────────────────────────────────────────

  if (enviado) {
    return (
      <div ref={arriba} className="scroll-mt-24 rounded-2xl border border-site-border bg-site-bg p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-site-accent/10 text-site-accent">
          <Check size={28} />
        </div>
        <h2 className="mt-4 font-site-serif text-2xl font-semibold text-site-ink-strong">{t("¡Recibimos tu diagnóstico!")}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-site-muted">
          {t("Lo revisamos y te escribimos para coordinar una conversación de 15 minutos, sin costo. Si prefieres adelantarte, escríbenos por WhatsApp.")}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-site-accent px-6 py-3 text-sm font-semibold text-site-bg transition-colors hover:bg-site-accent-light"
          >
            <MessageCircle size={16} /> {" "}{t("Escribir por WhatsApp")}
          </a>
          <Link
            href="/"
            className="inline-flex items-center rounded-xl border border-site-border px-6 py-3 text-sm font-semibold text-site-ink transition-colors hover:border-site-accent"
          >
            {t("Volver al inicio")}
          </Link>
        </div>
      </div>
    );
  }

  const pantalla = () => {
    if (actual === "negocio") {
      return (
        <Pregunta titulo={t("¿Cómo se llama tu negocio?")} ayuda={t("Así sabemos de quién se trata cuando te escribamos.")}>
          <label className="block text-sm font-medium text-site-ink">
            {t("Nombre del negocio")}
            <input
              type="text"
              value={r.negocio}
              maxLength={100}
              onChange={(e) => set("negocio", e.target.value)}
              className={campo}
              placeholder={t("Por ejemplo: Ferretería El Cerro")}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-site-ink">
              {t("Razón social")}{" "}<span className="text-site-muted">{t("(opcional)")}</span>
              <input
                type="text"
                value={r.razonSocial ?? ""}
                maxLength={120}
                autoComplete="organization"
                onChange={(e) => set("razonSocial", e.target.value)}
                className={campo}
                placeholder={t("Por ejemplo: Comercial El Cerro SpA")}
              />
            </label>
            <label className="block text-sm font-medium text-site-ink">
              {t("RUT de la empresa")}{" "}<span className="text-site-muted">{t("(opcional)")}</span>
              <input
                type="text"
                inputMode="text"
                value={r.rut ?? ""}
                maxLength={12}
                onChange={(e) => set("rut", e.target.value)}
                onBlur={() => {
                  setRutTocado(true);
                  const f = r.rut?.trim() ? formatearRut(r.rut) : null;
                  if (f) set("rut", f);
                }}
                aria-invalid={rutTocado && !rutValido}
                className={campo}
                placeholder="76.123.456-7"
              />
            </label>
          </div>
          {rutTocado && !rutValido ? (
            <p role="alert" className="text-xs text-red-500">
              {t("Ese RUT no es válido. Revísalo o déjalo en blanco.")}
            </p>
          ) : (
            <p className="text-xs text-site-muted">
              {t("Si tu negocio está a tu nombre, el RUT es un dato personal: puedes dejarlo en blanco.")}
            </p>
          )}
        </Pregunta>
      );
    }

    if (actual === "ubicacion") {
      const larga = (region?.comunas.length ?? 0) > LISTA_LARGA;
      const filtro = normalizar(busqueda);
      const comunas = (region?.comunas ?? []).filter(
        (c) => filtro.length < 2 || normalizar(c.texto).includes(filtro)
      );
      return (
        <Pregunta titulo={t("¿Dónde está tu negocio?")} ayuda={t("Así te mostramos primero lo que más se ve en tu zona.")}>
          <label className="block text-sm font-medium text-site-ink">
            {t("Región")}
            <select
              value={r.region}
              onChange={(e) => {
                setR((prev) => ({ ...prev, region: e.target.value, comuna: "" }));
                setSugerida(null);
                setBusqueda("");
              }}
              className={campo}
            >
              <option value="" disabled>
                {t("Elige tu región")}
              </option>
              {REGIONES.map((x) => (
                <option key={x.id} value={x.id}>
                  {t(x.nombre)}
                </option>
              ))}
              <option value={FUERA_DE_CHILE}>{t("Fuera de Chile")}</option>
            </select>
          </label>
          {sugerida && sugerida === r.region && (
            <p className="flex items-start gap-2 text-xs text-site-muted">
              <MapPin size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-site-accent" />
              {t("La marcamos según tu conexión. Si no es la de tu negocio, cámbiala.")}
            </p>
          )}
          {region && (
            <>
              <p className="pt-2 text-sm font-medium text-site-ink">{t("¿En qué comuna?")}</p>
              {larga && (
                <Buscador
                  valor={busqueda}
                  onChange={setBusqueda}
                  etiqueta={`${t("Buscar comuna en")} ${t(region.nombre)}`}
                  placeholder={t("Escribe para filtrar las comunas")}
                />
              )}
              {sinResultado() && (
                <SinResultados busqueda={busqueda}>{t("Revisa que la región sea la correcta.")}</SinResultados>
              )}
              <Unica opciones={comunas} valor={r.comuna} onChange={(v) => set("comuna", v)} />
            </>
          )}
        </Pregunta>
      );
    }

    if (actual === "categoria") {
      const encontrados = buscarRubros(busqueda, t);
      const buscando = normalizar(busqueda).length >= 2;
      const deLaZona = rubrosDeLaZona(r.region, r.comuna);
      // El título nombra la comuna solo si la lista es propia de ella.
      const comunaZona = ZONAS[r.region]?.porComuna?.[r.comuna]
        ? region?.comunas.find((c) => c.id === r.comuna)
        : undefined;
      return (
        <Pregunta titulo={t("¿Qué tipo de negocio es?")} ayuda={t("Búscalo por su nombre o elige la categoría más parecida.")}>
          <Buscador
            valor={busqueda}
            onChange={setBusqueda}
            etiqueta={t("Buscar tu tipo de negocio")}
            placeholder={t("Por ejemplo: ferretería, taller, cabañas, kine")}
          />
          {buscando && encontrados.length > 0 && (
            <div role="radiogroup" aria-label={t("Resultados de la búsqueda")} className="grid gap-2">
              {encontrados.slice(0, 8).map(({ categoria: c, rubro: x }) => (
                <OpcionBoton
                  key={x.id}
                  activa={r.rubro === x.id}
                  descripcion={t(c.nombre)}
                  onClick={() => elegirDesdeBuscador(c.id, x.id)}
                >
                  {t(x.nombre)}
                </OpcionBoton>
              ))}
            </div>
          )}
          {buscando && encontrados.length === 0 && (
            <SinResultados busqueda={busqueda}>
              {t("Elige abajo la categoría más parecida; dentro de cada una hay una opción «Otro» para contarnos qué haces.")}
            </SinResultados>
          )}
          {!buscando && deLaZona.length > 0 && (
            <>
              <p className="pt-2 text-sm font-medium text-site-ink">
                {t("Frecuentes en")}{" "}{t(comunaZona?.texto) ?? t(region?.nombre)}
              </p>
              <div role="radiogroup" aria-label={t("Frecuentes en tu zona")} className="grid gap-2 sm:grid-cols-2">
                {deLaZona.map(({ categoria: c, rubro: x }) => (
                  <OpcionBoton
                    key={x.id}
                    activa={r.rubro === x.id}
                    descripcion={t(c.nombre)}
                    onClick={() => elegirDesdeBuscador(c.id, x.id)}
                  >
                    {t(x.nombre)}
                  </OpcionBoton>
                ))}
              </div>
            </>
          )}
          {(buscando || deLaZona.length > 0) && (
            <p className="pt-2 text-sm font-medium text-site-ink">{t("O elige una categoría")}</p>
          )}
          <div role="radiogroup" className="grid gap-2 sm:grid-cols-2">
            {CATEGORIAS.map((c) => (
              <OpcionBoton
                key={c.id}
                activa={r.categoria === c.id}
                descripcion={t(c.descripcion)}
                onClick={() =>
                  setR((prev) => ({
                    ...prev,
                    categoria: c.id,
                    // Cambiar de categoría invalida el rubro elegido.
                    rubro: prev.categoria === c.id ? prev.rubro : "",
                  }))
                }
              >
                {t(c.nombre)}
              </OpcionBoton>
            ))}
          </div>
        </Pregunta>
      );
    }

    if (actual === "rubro" && categoria) {
      const elegido = categoria.rubros.find((x) => x.id === r.rubro);
      const esOtro = elegido?.id.startsWith("otro");
      const larga = categoria.rubros.length > LISTA_LARGA;
      const visibles = filtrarRubros(categoria.rubros, busqueda, t);
      return (
        <Pregunta titulo={t("¿Cuál de estos se parece más a tu negocio?")}>
          {larga && (
            <Buscador
              valor={busqueda}
              onChange={setBusqueda}
              etiqueta={`${t("Buscar en")} ${t(categoria.nombre)}`}
              placeholder={t("Escribe para filtrar la lista")}
            />
          )}
          {sinResultado() && (
            <SinResultados busqueda={busqueda}>{t("Marca «Otro» y cuéntanos qué haces.")}</SinResultados>
          )}
          <div role="radiogroup" className="grid gap-2 sm:grid-cols-2">
            {visibles.map((x) => (
              <OpcionBoton key={x.id} activa={r.rubro === x.id} onClick={() => set("rubro", x.id)}>
                {t(x.nombre)}
              </OpcionBoton>
            ))}
          </div>
          {esOtro && (
            <label className="block text-sm font-medium text-site-ink">
              {t("¿Qué hace tu negocio?")}{" "}<span className="text-site-muted">{t("(opcional)")}</span>
              <input
                type="text"
                value={r.rubroOtro ?? ""}
                maxLength={100}
                onChange={(e) => set("rubroOtro", e.target.value)}
                className={campo}
              />
            </label>
          )}
          {r.categoria === "salud" && (
            <p className="rounded-xl bg-site-accent/10 p-3 text-xs text-site-ink">
              {t("Este diagnóstico pregunta por la gestión de tu consulta, nunca por tus pacientes. No escribas datos de pacientes en ningún campo.")}
            </p>
          )}
        </Pregunta>
      );
    }

    if (actual === "tamano") {
      return (
        <Pregunta titulo={t("Cuéntanos el tamaño de tu negocio")}>
          <p className="text-sm font-medium text-site-ink">{t("¿Cuántas personas trabajan, contándote?")}</p>
          <Unica opciones={TRABAJADORES} valor={r.trabajadores} onChange={(v) => set("trabajadores", v)} />
          <p className="pt-2 text-sm font-medium text-site-ink">{t("¿Cuántos locales tienes?")}</p>
          <Unica opciones={LOCALES} valor={r.locales} onChange={(v) => set("locales", v)} />
          <p className="pt-2 text-sm font-medium text-site-ink">{t("¿Le vendes a empresas o contratistas?")}</p>
          <Unica opciones={VENDE_EMPRESAS} valor={r.vendeEmpresas} onChange={(v) => set("vendeEmpresas", v)} />
        </Pregunta>
      );
    }

    if (actual === "herramientas") {
      return (
        <Pregunta titulo={t("¿Con qué llevas hoy tu negocio?")} ayuda={t("Marca todo lo que uses.")}>
          <div className="grid gap-2 sm:grid-cols-2">
            {HERRAMIENTAS.map((h) => (
              <OpcionBoton
                key={h.id}
                multiple
                activa={r.herramientas.includes(h.id)}
                onClick={() => toggle("herramientas", h.id)}
              >
                {t(h.texto)}
              </OpcionBoton>
            ))}
          </div>
          {r.herramientas.some((h) => HERRAMIENTAS_CON_NOMBRE.includes(h)) && (
            <label className="block text-sm font-medium text-site-ink">
              {t("¿Cuáles usas?")}{" "}<span className="text-site-muted">{t("(opcional)")}</span>
              <input
                type="text"
                list="diagnostico-sistemas"
                value={r.sistemaCual ?? ""}
                maxLength={100}
                onChange={(e) => set("sistemaCual", e.target.value)}
                className={campo}
                placeholder={t("Escribe y elige: Bsale, Getnet, AgendaPro…")}
                autoComplete="off"
              />
              <datalist id="diagnostico-sistemas">
                {SISTEMAS.map((s) => (
                  <option key={s} value={s} />
                ))}
              </datalist>
            </label>
          )}
          <p className="pt-2 text-sm font-medium text-site-ink">{t("¿Publicas en las redes o en el sitio de tu negocio?")}</p>
          <Unica opciones={PRESENCIA_ACTIVA} valor={r.presenciaActiva} onChange={(v) => set("presenciaActiva", v)} />
        </Pregunta>
      );
    }

    if (actual.startsWith("negocio:")) {
      const pantalla = PANTALLAS_NEGOCIO.find((p) => p.id === actual.slice(8));
      if (!pantalla) return null;
      return (
        <Pregunta titulo={t(pantalla.titulo)} ayuda={t(pantalla.ayuda)}>
          {pantalla.preguntas.map((p, i) => (
            <div key={p.id} className={i > 0 ? "space-y-4 pt-2" : "space-y-4"}>
              <p className="text-sm font-medium text-site-ink">
                {t(p.texto)}
                {p.multiple && <span className="text-site-muted"> {" "}{t("(puedes marcar varias)")}</span>}
              </p>
              <div role={p.multiple ? "group" : "radiogroup"} aria-label={t(p.texto)} className="grid gap-2 sm:grid-cols-2">
                {opcionesVisibles(p, r.categoria).map((o) => (
                  <OpcionBoton
                    key={o.id}
                    multiple={p.multiple}
                    activa={(r.sobreNegocio[p.id] ?? []).includes(o.id)}
                    onClick={() => marcarNegocio(p.id, o.id)}
                  >
                    {t(o.texto)}
                  </OpcionBoton>
                ))}
              </div>
            </div>
          ))}
        </Pregunta>
      );
    }

    if (actual === "problemas") {
      const sugeridos = problemasSugeridos(respuestasNegocioVigentes(r.sobreNegocio, r.categoria));
      const { tipicos, otros } = problemasOrdenados(r.categoria, r.rubro, sugeridos);
      const lleno = r.problemas.length >= MAX_PROBLEMAS;
      const buscando = normalizar(busqueda).length >= 2;
      const encontrados = buscarProblemas(busqueda, t);
      const casilla = (p: (typeof tipicos)[number]) => {
        const activa = r.problemas.includes(p.id);
        return (
          <OpcionBoton
            key={p.id}
            multiple
            activa={activa}
            descripcion={sugeridos.includes(p.id) ? t("Por lo que nos contaste") : undefined}
            onClick={() => toggle("problemas", p.id, MAX_PROBLEMAS)}
          >
            <span className={!activa && lleno ? "opacity-50" : undefined}>{t(p.texto)}</span>
          </OpcionBoton>
        );
      };
      // Lo marcado desde el buscador o desde "ver más" sigue a la vista al cerrar la búsqueda.
      const marcadosFuera = otros.filter((p) => r.problemas.includes(p.id));
      return (
        <Pregunta
          titulo={t("¿Qué te gustaría resolver?")}
          ayuda={`${t("Marca hasta")} ${MAX_PROBLEMAS}${t(", lo que más te pesa primero. Arriba están los más comunes en tu rubro.")}`}
        >
          <Buscador
            valor={busqueda}
            onChange={setBusqueda}
            etiqueta={t("Buscar un problema")}
            placeholder={t("Busca: facturas, turnos, Booking, WhatsApp, n8n…")}
          />
          {buscando ? (
            encontrados.length > 0 ? (
              <div className="grid gap-2">{encontrados.map(casilla)}</div>
            ) : (
              <SinResultados busqueda={busqueda}>
                {t("Marca lo más parecido o «No sé por dónde partir»: lo vemos en la conversación.")}
              </SinResultados>
            )
          ) : (
            <>
              <div className="grid gap-2">
                {tipicos.map(casilla)}
                {!verMas && marcadosFuera.map(casilla)}
              </div>
              {verMas &&
                GRUPOS.map((g) => {
                  const delGrupo = otros.filter((p) => p.grupo === g.id);
                  if (!delGrupo.length) return null;
                  return (
                    <div key={g.id} className="space-y-2 pt-2">
                      <p className="text-xs font-semibold uppercase tracking-wide text-site-muted">{t(g.nombre)}</p>
                      <div className="grid gap-2">{delGrupo.map(casilla)}</div>
                    </div>
                  );
                })}
              {!verMas && otros.length > 0 && (
                <button
                  type="button"
                  onClick={() => setVerMas(true)}
                  className="text-sm font-semibold text-site-accent hover:underline"
                >
                  {t("Ver todas las opciones (")}{otros.length} {" "}{t("más)")}
                </button>
              )}
            </>
          )}
          <p className="text-xs text-site-muted" aria-live="polite">
            {r.problemas.length} {" "}{t("de")}{" "}{MAX_PROBLEMAS} {" "}{t("marcados")}
          </p>
        </Pregunta>
      );
    }

    if (actual.startsWith("detalle:")) {
      const d = detalles.find((x) => x.id === actual.slice(8));
      if (!d) return null;
      return (
        <Pregunta titulo={t(d.texto)}>
          <Unica
            opciones={d.opciones}
            valor={r.detalles[d.id] ?? ""}
            onChange={(v) => set("detalles", { ...r.detalles, [d.id]: v })}
          />
        </Pregunta>
      );
    }

    if (actual === "incorporar") {
      return (
        <Pregunta
          titulo={t("¿Qué te gustaría incorporar?")}
          ayuda={t("Según lo que contaste, esto podría ayudarte. Desmarca lo que no te interese.")}
        >
          <div className="grid gap-2">
            {sugeridos.map(({ modulo }) => (
              <OpcionBoton
                key={modulo.id}
                multiple
                activa={seleccionados.includes(modulo.id)}
                descripcion={t(modulo.queResuelve)}
                onClick={() => alternarModulo(modulo.id)}
              >
                {t(modulo.nombre)}
              </OpcionBoton>
            ))}
          </div>
          <label className="block pt-2 text-sm font-medium text-site-ink">
            {t("¿Algo más que quieras contarnos?")}{" "}<span className="text-site-muted">{t("(opcional)")}</span>
            <textarea
              value={r.comentario ?? ""}
              maxLength={500}
              rows={3}
              onChange={(e) => set("comentario", e.target.value)}
              className={campo}
              placeholder={t("Por ejemplo: quiero partir por el stock y después ver la tienda en línea.")}
            />
          </label>
          {/* Texto libre: se pide expresamente no escribir datos sensibles (Ley 21.719). */}
          <p className="text-xs text-site-muted">
            {t("Cuéntanos de tu negocio. No escribas datos de salud ni datos de tus clientes o de otras personas.")}
          </p>
        </Pregunta>
      );
    }

    if (actual === "plazo") {
      return (
        <Pregunta titulo={t("¿Para cuándo te gustaría tenerlo resuelto?")}>
          <Unica opciones={PLAZOS} valor={r.plazo} onChange={(v) => set("plazo", v)} />
        </Pregunta>
      );
    }

    // Resultado + contacto. Muestra lo que la persona marcó en la pregunta
    // final; si desmarcó todo, muestra todo lo sugerido para conversarlo.
    const { elegidos } = separarModulos({ problemas: r.problemas, incorporar: seleccionados });
    const modulos = elegidos.length ? elegidos : sugeridos;
    return (
      <div className="space-y-8">
        <div>
          <h2 className="font-site-serif text-2xl font-semibold text-site-ink-strong">{t("Tu resultado")}</h2>
          <p className="mt-1 text-sm text-site-muted">
            {elegidos.length
              ? t("Esto es lo que te interesa incorporar, según lo que marcaste.")
              : t("No marcaste ninguna opción: esto es lo que podría ayudarte, según lo que contaste.")}{" "}
            {t("Lo afinamos juntos en una conversación de 15 minutos, sin costo.")}
          </p>
        </div>

        <ul className="space-y-3">
          {modulos.map(({ modulo, problemas }) => (
            <li key={modulo.id} className="rounded-xl border border-site-border bg-site-bg p-4">
              <p className="font-semibold text-site-ink-strong">{t(modulo.nombre)}</p>
              <p className="mt-1 text-sm text-site-ink">{t(modulo.queResuelve)}</p>
              <p className="mt-2 text-xs text-site-muted">
                {t("Para:")}{" "}{problemas.map((p) => enMinuscula(t(p.texto))).join(" · ")}
              </p>
            </li>
          ))}
        </ul>

        <div className="rounded-2xl border border-site-border bg-site-bg p-6 shadow-sm">
          <h3 className="font-site-serif text-lg font-semibold text-site-ink-strong">{t("¿Dónde te escribimos?")}</h3>
          {/* Honeypot: invisible para las personas. */}
          <input
            type="text"
            value={contacto.website}
            onChange={(e) => setContacto({ ...contacto, website: e.target.value })}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-site-ink">
              {t("Tu nombre *")}
              <input
                type="text"
                value={contacto.nombre}
                maxLength={100}
                autoComplete="name"
                onChange={(e) => setContacto({ ...contacto, nombre: e.target.value })}
                className={campo}
              />
            </label>
            <label className="block text-sm font-medium text-site-ink">
              {t("Email *")}
              <input
                type="email"
                value={contacto.email}
                maxLength={254}
                autoComplete="email"
                onChange={(e) => setContacto({ ...contacto, email: e.target.value })}
                className={campo}
                placeholder={t("tu@email.com")}
              />
            </label>
            <label className="block text-sm font-medium text-site-ink sm:col-span-2">
              {t("WhatsApp o teléfono")}{" "}<span className="text-site-muted">{t("(opcional)")}</span>
              <input
                type="tel"
                value={contacto.telefono}
                maxLength={20}
                autoComplete="tel"
                onChange={(e) => setContacto({ ...contacto, telefono: e.target.value })}
                className={campo}
                placeholder="+56 9 1234 5678"
              />
            </label>
          </div>

          {/* Consentimiento sin premarcar (Ley 21.719). */}
          <label className="mt-4 flex items-start gap-3 text-sm text-site-ink">
            <input
              type="checkbox"
              checked={contacto.consentimiento}
              onChange={(e) => setContacto({ ...contacto, consentimiento: e.target.checked })}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--site-accent)]"
            />
            <span>
              {t("Acepto que Vectium me contacte por este diagnóstico. Mis datos se usan solo para eso y puedo pedir que los eliminen cuando quiera (")}
              <Link href="/privacidad" className="text-site-accent hover:underline">
                {t("Política de Privacidad")}
              </Link>
              ).
            </span>
          </label>

          {error && (
            <p role="alert" className="mt-4 text-sm text-red-500">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={enviar}
            disabled={enviando}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-site-accent px-8 py-3 text-sm font-semibold text-site-bg shadow-lg shadow-site-accent/20 transition-all hover:bg-site-accent-light disabled:cursor-not-allowed disabled:opacity-50"
          >
            {enviando ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                {t("Enviando...")}
              </>
            ) : (
              <>
                <Send size={16} /> {" "}{t("Enviar mi diagnóstico")}
              </>
            )}
          </button>
        </div>
      </div>
    );
  };

  const enResultado = actual === "resultado";

  return (
    <div ref={arriba} className="scroll-mt-24">
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs text-site-muted">
          <span>{enResultado ? t("Último paso") : `${t("Paso")} ${Math.min(paso, pasos.length - 1) + 1} ${t("de")} ${pasos.length}`}</span>
          <button type="button" onClick={reiniciar} className="hover:text-site-accent hover:underline">
            {t("Empezar de nuevo")}
          </button>
        </div>
        <div
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-site-border"
          role="progressbar"
          aria-valuenow={progreso}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="h-full rounded-full bg-site-accent transition-all" style={{ width: `${progreso}%` }} />
        </div>
      </div>

      <div className={enResultado ? "" : "rounded-2xl border border-site-border bg-site-bg p-6 shadow-sm sm:p-8"}>
        {pantalla()}
      </div>

      <div className="mt-6 flex items-center justify-between">
        {paso > 0 ? (
          <button
            type="button"
            onClick={anterior}
            className="inline-flex items-center gap-2 rounded-xl border border-site-border px-5 py-2.5 text-sm font-semibold text-site-ink transition-colors hover:border-site-accent"
          >
            <ArrowLeft size={16} /> {" "}{t("Atrás")}
          </button>
        ) : (
          <span />
        )}
        {!enResultado && (
          <button
            type="button"
            onClick={siguiente}
            disabled={!completo(actual)}
            className="inline-flex items-center gap-2 rounded-xl bg-site-accent px-6 py-2.5 text-sm font-semibold text-site-bg transition-colors hover:bg-site-accent-light disabled:cursor-not-allowed disabled:opacity-40"
          >
            {pasos[paso + 1] === "resultado" ? t("Ver mi resultado") : t("Siguiente")} <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
