"use client";

import { useRef, useState } from "react";
import { Enlace as Link } from "@/lib/idioma/Enlace";
import { useRouter } from "next/navigation";
import { motion, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Mail, MapPin, MessageCircle, Github, Send } from "lucide-react";
import { vectiumTheme } from "@/styles/theme";
import { contactSchema, type ContactFormData } from "@/lib/validations/contact";
import { enviarContacto } from "@/lib/contacto/cliente";
import { SiteAurora } from "@/components/site/SiteAurora";
import { SectionHeading } from "@/components/site/SectionHeading";
import { useIdioma, useTraductor } from "@/lib/idioma/contexto";
import { ruta } from "@/lib/idioma/rutas";

export function ContactSection() {
  const t = useTraductor();
  const ref = useRef(null);
  const idioma = useIdioma();
  const router = useRouter();
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    try {
      // El honeypot (`website`) viaja con el resto: lo descarta el servidor,
      // que es donde un bot no puede saltarse la revision.
      const result = await enviarContacto(data);

      if (result.success) {
        toast.success(t("¡Mensaje enviado correctamente!"), {
          description: t("Te responderemos pronto a tu email."),
        });
        reset();
        setTimeout(() => {
          router.push(ruta("/contacto/gracias", idioma));
        }, 2000);
      } else {
        toast.error(t("Error al enviar el mensaje"), {
          description:
            t(
              result.error ??
                "Por favor intenta nuevamente o escríbenos directamente a contacto@vectium.cl"
            ),
        });
      }
    } catch {
      toast.error(t("Error inesperado"), {
        description: t("Por favor intenta nuevamente más tarde."),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contacto"
      ref={ref}
      className="relative isolate overflow-hidden bg-site-surface py-24 lg:py-32"
    >
      <SiteAurora variant="center" />

      <div className="relative z-[2] mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <SectionHeading
          eyebrow="Contacto"
          title="Hablemos de"
          titleAccent="tu proyecto"
          subtitle="Cuéntanos qué necesitas y te respondemos con una propuesta concreta, sin compromiso."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-5">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-site-accent/10 text-site-accent">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-site-ink-strong">{t("Email")}</h3>
                  <a
                    href={`mailto:${vectiumTheme.company.email}`}
                    className="text-sm text-site-muted transition-colors hover:text-site-accent"
                  >
                    {vectiumTheme.company.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-site-accent/10 text-site-accent">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-site-ink-strong">
                    {t("Ubicación")}
                  </h3>
                  <p className="text-sm text-site-muted">
                    {t(vectiumTheme.company.location)}
                  </p>
                </div>
              </div>

              {/* LinkedIn e Instagram salieron: no existe pagina de empresa y
                  un icono con href="#" es un link muerto. Vuelven cuando
                  existan las cuentas de verdad. */}

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-site-accent/10 text-site-accent">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-site-ink-strong">WhatsApp</h3>
                  <a
                    href="https://wa.me/56992841001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-site-muted transition-colors hover:text-site-accent"
                  >
                    +56 9 9284 1001
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-site-accent/10 text-site-accent">
                  <Github size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-site-ink-strong">GitHub</h3>
                  <a
                    href="https://github.com/Vectium-SpA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-site-muted transition-colors hover:text-site-accent"
                  >
                    
                    github.com/Vectium-SpA
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="rounded-2xl border border-site-border bg-site-bg p-8 shadow-sm"
            >
              {/* Honeypot field - anti spam */}
              <input
                type="text"
                {...register("website")}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="grid gap-6 sm:grid-cols-2">
                {/* Nombre */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-site-ink"
                  >
                    {t("Nombre completo *")}
                  </label>
                  <input
                    id="name"
                    type="text"
                    {...register("name")}
                    className="mt-1.5 w-full rounded-xl border border-site-border bg-site-surface px-4 py-3 text-sm text-site-ink-strong placeholder:text-site-muted focus:border-site-accent focus:bg-site-bg focus:outline-none focus:ring-1 focus:ring-site-accent"
                    placeholder={t("Tu nombre")}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">
                      {t(errors.name.message)}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-site-ink"
                  >
                    {t("Email *")}
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register("email")}
                    className="mt-1.5 w-full rounded-xl border border-site-border bg-site-surface px-4 py-3 text-sm text-site-ink-strong placeholder:text-site-muted focus:border-site-accent focus:bg-site-bg focus:outline-none focus:ring-1 focus:ring-site-accent"
                    placeholder={t("tu@email.com")}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">
                      {t(errors.email.message)}
                    </p>
                  )}
                </div>

                {/* Empresa */}
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium text-site-ink"
                  >
                    {t("Empresa")}{" "}
                    <span className="text-site-muted">{t("(opcional)")}</span>
                  </label>
                  <input
                    id="company"
                    type="text"
                    {...register("company")}
                    className="mt-1.5 w-full rounded-xl border border-site-border bg-site-surface px-4 py-3 text-sm text-site-ink-strong placeholder:text-site-muted focus:border-site-accent focus:bg-site-bg focus:outline-none focus:ring-1 focus:ring-site-accent"
                    placeholder={t("Tu empresa o institución")}
                  />
                  {errors.company && (
                    <p className="mt-1 text-xs text-red-500">
                      {t(errors.company.message)}
                    </p>
                  )}
                </div>

                {/* Teléfono */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-site-ink"
                  >
                    {t("Teléfono")}{" "}
                    <span className="text-site-muted">{t("(opcional)")}</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register("phone")}
                    className="mt-1.5 w-full rounded-xl border border-site-border bg-site-surface px-4 py-3 text-sm text-site-ink-strong placeholder:text-site-muted focus:border-site-accent focus:bg-site-bg focus:outline-none focus:ring-1 focus:ring-site-accent"
                    placeholder="+56 9 1234 5678"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-500">
                      {t(errors.phone.message)}
                    </p>
                  )}
                </div>

                {/* Mensaje */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-site-ink"
                  >
                    {t("Mensaje *")}
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    {...register("message")}
                    className="mt-1.5 w-full resize-none rounded-xl border border-site-border bg-site-surface px-4 py-3 text-sm text-site-ink-strong placeholder:text-site-muted focus:border-site-accent focus:bg-site-bg focus:outline-none focus:ring-1 focus:ring-site-accent"
                    placeholder={t("Cuéntanos sobre tu proyecto o consulta...")}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-500">
                      {t(errors.message.message)}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-site-accent px-8 py-3 text-sm font-semibold text-site-bg shadow-lg shadow-site-accent/20 transition-all hover:bg-site-accent-light disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      {t("Enviando...")}
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      {t("Enviar mensaje")}
                    </>
                  )}
                </button>
                {/* Informacion al titular antes de enviar (Ley 21.719): para
                    que se usan los datos y donde leer el detalle. */}
                <p className="mt-3 text-xs leading-relaxed text-site-muted">
                  {t("Usaremos tus datos solo para responder tu consulta. Puedes pedir que los eliminemos cuando quieras. Más detalle en nuestra")}{" "}
                  <Link
                    href="/privacidad"
                    className="text-site-accent hover:underline"
                  >
                    {t("Política de Privacidad")}
                  </Link>
                  .
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
