"use client";

import { useState } from "react";
import { Enlace as Link } from "@/lib/idioma/Enlace";
import { usePathname } from "next/navigation";
import { Github, MessageCircle, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { vectiumTheme } from "@/styles/theme";
import { suscribirNewsletter } from "@/lib/contacto/cliente";
import { VectiumIsotipo, VectiumPalabra } from "@/components/site/VectiumLogo";
import { useTraductorDe } from "@/lib/idioma/contexto";
import { marco } from "@/lib/idioma/en/marco";

const footerLinks = [
  { label: "Sobre Nosotros", href: "/sobre-nosotros" },
  { label: "Soluciones", href: "/soluciones" },
  { label: "Cómo trabajamos", href: "/como-trabajamos" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Contacto", href: "/contacto" },
  { label: "Diagnóstico gratis", href: "/diagnostico?origen=sitio" },
  { label: "Preguntas Frecuentes", href: "/faq" },
  { label: "Política de Privacidad", href: "/privacidad" },
  { label: "Términos de Uso", href: "/terminos" },
  { label: "Eliminación de Datos", href: "/eliminacion-de-datos" },
];

export function Footer() {
  const t = useTraductorDe(marco);
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);

  const onSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !consent || sending) return;
    setSending(true);
    const res = await suscribirNewsletter(email.trim());
    if (res.success) {
      toast.success(t("¡Listo! Te anotamos."), {
        description: t("Te escribiremos cuando haya novedades."),
      });
      setEmail("");
      setConsent(false);
    } else {
      toast.error(t("No pudimos registrar tu correo"), {
        description:
          t(res.error ?? "Escríbenos directamente a contacto@vectium.cl"),
      });
    }
    setSending(false);
  };

  // Farmateca tiene su propio chrome (nav/footer). Ocultar el corporativo en /farmateca/*
  if (pathname.startsWith("/farmateca")) return null;

  return (
    <footer className="bg-site-bg-deep text-site-muted">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Column 1: Logo & Tagline */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3 text-site-ink-strong" aria-label={t("Vectium, inicio")}>
              <VectiumIsotipo className="h-9 w-auto" />
              <VectiumPalabra className="h-3.5 w-auto" />
            </Link>
            <p className="mt-5 font-[family-name:var(--font-site-serif)] text-lg text-site-ink-strong">
              {t("Software a la medida de")}{" "}<em className="text-site-accent">{t("tu negocio.")}</em>
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed">
              {t("Empresa tecnológica chilena especializada en software a medida: plataformas, apps y sistemas de gestión hechos para cómo funciona cada negocio.")}
            </p>
            {/* LinkedIn salio: no existe la pagina y el href="#" era un link
                muerto. Vuelve cuando exista la cuenta. */}
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://wa.me/56992841001"
                target="_blank"
                rel="noopener noreferrer"
                className="text-site-muted transition-colors hover:text-site-ink-strong"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
              <a
                href="https://github.com/Vectium-SpA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-site-muted transition-colors hover:text-site-ink-strong"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-site-ink-strong uppercase">
              {t("Enlaces")}
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-site-ink-strong"
                  >
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Newsletter */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-site-ink-strong uppercase">
              {t("Contacto")}
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-2 text-sm">
                <Mail size={16} className="shrink-0" />
                <a
                  href={`mailto:${vectiumTheme.company.email}`}
                  className="transition-colors hover:text-site-ink-strong"
                >
                  {vectiumTheme.company.email}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone size={16} className="shrink-0" />
                <a href={vectiumTheme.company.phoneHref} className="transition-colors hover:text-site-ink-strong">
                  {vectiumTheme.company.phone}
                </a>
              </li>
              {/* Razón social, domicilio y teléfono: iguales a los de la verificación de Meta. */}
              <li className="flex items-start gap-2 text-sm">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>
                  {vectiumTheme.company.legalName} · RUT {vectiumTheme.company.rut}
                  <br />
                  {t(vectiumTheme.company.address)}
                  <br />
                  {t("Operamos desde la Región de Atacama")}
                </span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="text-sm font-semibold text-site-ink-strong">
                
                Newsletter
              </h4>
              <p className="mt-2 text-xs">
                {t("Suscríbete para recibir novedades sobre nuestros productos.")}
              </p>
              {/*
                `min-w-0` en el input NO es decorativo: un <input> tiene un
                ancho intrinseco (el atributo `size`, ~20 caracteres) y en un
                item flex `min-width` vale `auto`, asi que `flex-1` NO lo deja
                encogerse por debajo de eso. A 320px el formulario medía 317px
                dentro de 272 disponibles y ensanchaba el DOCUMENTO ENTERO: se
                veia scroll horizontal en todo el sitio, porque el footer es
                compartido. `min-w-0` le devuelve la capacidad de encoger.
              */}
              <form onSubmit={onSubscribe} className="mt-3 flex flex-wrap gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={sending}
                  placeholder={t("tu@email.com")}
                  aria-label={t("Tu correo electrónico")}
                  className="w-full min-w-0 flex-1 rounded-lg border border-site-border bg-site-surface px-4 py-2 text-sm text-site-ink-strong placeholder:text-site-muted focus:border-site-accent focus:outline-none disabled:opacity-60 min-[380px]:w-auto"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="shrink-0 rounded-lg bg-site-accent px-4 py-2 text-sm font-medium text-site-bg transition-colors hover:bg-site-accent-light disabled:opacity-60"
                >
                  {sending ? t("Enviando…") : t("Suscribir")}
                </button>
                {/* Comunicacion comercial: la casilla va sin premarcar y es
                    obligatoria (`basis-full` la baja a su propia linea). */}
                <label className="flex basis-full items-start gap-2 text-[11px] leading-relaxed text-site-muted">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    disabled={sending}
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[var(--site-accent)]"
                  />
                  <span>
                    {t("Acepto recibir novedades de Vectium por correo. Puedes darte de baja cuando quieras escribiendo a")}{" "}
                    {vectiumTheme.company.email}.
                  </span>
                </label>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-site-border pt-8 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} {" "}{t("Vectium SpA. Todos los derechos reservados.")}</p>
        </div>
      </div>
    </footer>
  );
}
