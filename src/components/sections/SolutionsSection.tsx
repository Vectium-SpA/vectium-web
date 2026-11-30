"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Enlace as Link } from "@/lib/idioma/Enlace";
import {
  Code,
  Globe,
  Smartphone,
  Plug,
  ArrowRight,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { SiteAurora } from "@/components/site/SiteAurora";
import { SectionHeading } from "@/components/site/SectionHeading";
import { useSpotlight } from "@/components/site/useSpotlight";
import { VectiumIsotipo } from "@/components/site/VectiumLogo";
import { useTraductor } from "@/lib/idioma/contexto";

// Cada pilar tiene que corresponder a trabajo que realmente hacemos. El bloque
// movil llego a anunciar "React Native", que no usamos en ningun proyecto: el
// stack movil es Flutter. No listar tecnologias solo por sonar completos.
const services = [
  {
    icon: Code,
    title: "Plataformas a Medida",
    description:
      "Sistemas donde varias empresas o sucursales operan sobre la misma plataforma, cada una con sus datos aislados, sus roles y sus cobros.",
    features: ["Multi-empresa", "Pagos en línea", "Datos aislados"],
  },
  {
    icon: Smartphone,
    title: "Aplicaciones Móviles",
    description:
      "Apps para iOS y Android construidas con Flutter, publicadas en ambas tiendas, con funcionamiento sin conexión y suscripciones.",
    features: ["Flutter", "App Store y Google Play", "Offline-first"],
  },
  {
    icon: Globe,
    title: "Sitios Web y Landings",
    description:
      "Sitios rápidos y optimizados para buscadores, construidos con Next.js y pensados para convertir visitas en contactos.",
    features: ["SEO optimizado", "Diseño responsive", "Alto rendimiento"],
  },
  {
    icon: Plug,
    title: "Integraciones y Automatización",
    description:
      "Conectamos lo que ya usas en vez de reemplazarlo: medios de pago chilenos, Google Workspace, bases de datos corporativas y flujos automáticos.",
    features: ["MercadoPago y Flow", "Google Calendar y Drive", "Bases de datos existentes"],
  },
];

const featuredProjects = [
  {
    title: "Farmateca",
    subtitle: "Bibliomédica Chilena",
    description:
      "Aplicación de referencia farmacológica con 2.994 medicamentos y 222 farmacias mapeadas. Funciona sin conexión, para profesionales de la salud.",
    tags: ["Salud", "Mobile", "Web"],
    link: "/farmateca",
    isInternal: true,
    cta: "Ver más detalles",
    captura: "/proyectos/farmateca/portada.webp",
  },
  {
    title: "resto-web · Reservas para restaurantes",
    subtitle: "Plataforma multi-restaurante",
    description:
      "Reservas en línea, panel de salón en tiempo real, correos automáticos, señas y sincronización con Google Calendar. Demostración pública disponible.",
    tags: ["SaaS", "Pagos", "Tiempo real"],
    // Va a la pagina de producto (2026-10-08): ahi esta la demo publica, los
    // paquetes con precio y como funciona. Antes iba directo a la demo, que
    // estaba con clave y devolvia 401.
    link: "/soluciones/resto-web",
    isInternal: true,
    cta: "Ver demo, paquetes y precios",
    captura: "/proyectos/resto-web/sitio-portada.webp",
  },
  {
    // Hasta el 2026-10-24 este destacado era "Gestionala" con enlace a su
    // sitio. Gestionala ya no se ofrece como producto (es el prototipo y
    // banco de piezas): lo que se vende es un sistema de gestion propio
    // para cada cliente. El enlace va al diagnostico, que es la entrada.
    title: "Sistemas de gestión a medida",
    subtitle: "Ventas, caja, stock, compras y flujo de caja",
    description:
      "Punto de venta, caja, inventario, compras con lectura de facturas, gastos y flujo de caja, armados para su negocio sobre una base propia ya probada. Sigue vendiendo sin conexión.",
    tags: ["Gestión", "Offline", "A medida"],
    link: "/diagnostico",
    isInternal: true,
    cta: "Pedir un diagnóstico",
    captura: undefined as string | undefined,
  },
];

export function SolutionsSection() {
  const t = useTraductor();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const spotlight = useSpotlight();

  return (
    <section
      id="soluciones"
      ref={ref}
      className="relative isolate overflow-hidden bg-site-bg py-24 lg:py-32"
    >
      <SiteAurora variant="split" />

      <div className="relative z-[2] mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <SectionHeading
          eyebrow="Servicios"
          title="Soluciones digitales"
          titleAccent="a tu medida"
          subtitle="Desarrollamos software, páginas web y aplicaciones móviles que impulsan el crecimiento de tu negocio."
        />

        {/* Services Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              onMouseMove={spotlight}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="site-card site-tint group rounded-2xl border border-site-border/60 bg-site-bg/80 p-8 shadow-sm backdrop-blur-xl"
            >
              <div
                className="site-icon-well site-float flex h-14 w-14 items-center justify-center rounded-xl text-site-accent transition-colors group-hover:text-site-ink-strong"
                style={{ ["--site-float-delay" as string]: `${index * 0.7}s` }}
              >
                <service.icon size={28} />
              </div>

              <h3 className="mt-6 text-xl font-semibold text-site-ink-strong">
                {t(service.title)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-site-muted">
                {t(service.description)}
              </p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <li
                    key={t(feature)}
                    className="inline-flex rounded-full border border-site-border/50 bg-site-surface px-3 py-1 text-xs font-medium text-site-muted transition-colors group-hover:border-site-accent/40 group-hover:bg-site-accent/10 group-hover:text-site-accent"
                  >
                    {t(feature)}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Featured Projects Header */}
        <SectionHeading
          eyebrow="Proyectos Destacados"
          title="Algunos de"
          titleAccent="nuestros trabajos"
          className="mt-20 sm:mt-24"
        />

        {/* Featured Projects Grid */}
        {/* 3 destacados: 1 col en celular, 2 en tablet y 3 en escritorio. Con
            `lg:grid-cols-2` el tercero quedaba solo en una fila a media pagina. */}
        <div className="mt-12 grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              onMouseMove={spotlight}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="site-card site-tint-strong group rounded-3xl border border-site-border bg-gradient-to-br from-site-surface to-site-bg p-8 shadow-sm"
            >
              {/* Filo superior: mismo degradado de siempre, ahora con el brillo
                  que barre en loop para que la tarjeta destacada se note. */}
              <div className="site-edge-sweep absolute left-0 right-0 top-0 h-1" />

              {/* Pantalla real (sin datos de clientes) o, si no hay, la marca. */}
              <div className="relative -mx-2 mb-6 h-40 overflow-hidden rounded-xl border border-site-border bg-site-bg-deep">
                {project.captura ? (
                  <img src={project.captura} alt={`${t("Pantalla de")} ${t(project.title)}`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                ) : (
                  <VectiumIsotipo className="absolute -right-6 -bottom-10 h-48 w-auto text-site-accent opacity-[0.14]" />
                )}
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-site-accent/25 bg-site-accent/10 px-4 py-1.5 text-xs font-semibold text-site-accent">
                <Sparkles size={14} className="site-float" />
                {t("Proyecto Destacado")}
              </div>

              <h3 className="mt-4 text-2xl font-bold text-site-ink-strong">
                {t(project.title)}
              </h3>
              <p className="text-sm text-site-muted">{t(project.subtitle)}</p>

              <p className="mt-4 leading-relaxed text-site-muted">
                {t(project.description)}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={t(tag)}
                    className="inline-flex rounded-full border border-site-border/50 bg-site-surface px-3 py-1 text-xs font-medium text-site-muted transition-colors group-hover:border-site-accent/40 group-hover:text-site-accent"
                  >
                    {t(tag)}
                  </span>
                ))}
              </div>

              {project.isInternal ? (
                <Link
                  href={project.link}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-site-accent transition-all hover:gap-3"
                >
                  {t(project.cta)}
                  <ArrowRight size={16} />
                </Link>
              ) : (
                /* Antes esta rama pintaba un texto muerto ("Proyecto privado"),
                   heredado del proyecto fantasma que se elimino. Ahora es un
                   enlace externo real. */
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-site-accent transition-all hover:gap-3"
                >
                  {/* El texto lo define cada proyecto. Decir "demo en vivo"
                      en todos prometia de mas en alguno. */}
                  {t(project.cta)}
                  <ExternalLink size={15} />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
