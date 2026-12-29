import type { Metadata } from "next";
import { alternativas } from "@/lib/idioma/metadatos";
import { PageHero } from "@/components/layout/PageHero";
import { SiteAurora } from "@/components/site/SiteAurora";

export const metadata: Metadata = {
  alternates: alternativas("/privacidad"),
  title: "Política de Privacidad | Vectium SpA",
  description: "Conoce cómo Vectium SpA protege y gestiona tus datos personales según la legislación chilena.",
};

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-site-bg">
      <PageHero
        badge="ÚLTIMA ACTUALIZACIÓN: DICIEMBRE 2026"
        title="Política de Privacidad"
        description="En Vectium SpA nos comprometemos a proteger tu privacidad y manejar tus datos personales de manera responsable."
      />

      {/* Aurora tenue y nada mas: es un documento legal, no una landing. El
          texto no se anima a proposito — un parrafo con obligaciones que
          aparece de a poco se lee peor y da desconfianza. */}
      <div className="relative isolate overflow-hidden">
        <SiteAurora variant="left" />

        <div className="relative z-[2] mx-auto max-w-4xl px-6 py-16 lg:px-8">
        <article className="prose prose-lg prose-gray mx-auto">
          {/* Introducción */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-site-ink mb-4">
              1. Introducción
            </h2>
            <p className="text-lg text-site-ink leading-relaxed">
              Vectium SpA (en adelante, "Vectium", "nosotros" o "la empresa"), RUT 78.312.836-5, con
              domicilio en El Trovador 4280, Oficina 307, comuna de Las Condes, Región Metropolitana,
              Chile, es el responsable del tratamiento de tus datos personales, respeta tu privacidad
              y se compromete a protegerlos. Esta Política de Privacidad explica cómo recopilamos,
              usamos, almacenamos y protegemos tu información de acuerdo con la Ley N° 19.628 sobre
              Protección de la Vida Privada y sus modificaciones, incluida la Ley N° 21.719 desde su
              entrada en vigencia, el 15 de octubre de 2027.
            </p>
          </section>

          {/* Datos que recopilamos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-site-ink mb-4">
              2. Datos que Recopilamos
            </h2>

            <h3 className="text-xl font-semibold text-site-ink mb-3 mt-6">
              2.1. Información de Contacto
            </h3>
            <p className="text-lg text-site-ink leading-relaxed mb-4">
              A través del formulario de cotización y los demás formularios del sitio, recopilamos:
            </p>
            <ul className="list-disc pl-6 text-lg text-site-ink space-y-2">
              <li>Nombre</li>
              <li>Correo electrónico o número de WhatsApp, el que prefieras dejar</li>
              <li>Lo que marcas que necesitas</li>
              <li>Mensaje o consulta, si lo escribes</li>
            </ul>
            <p className="text-lg text-site-ink leading-relaxed mt-4">
              Usamos estos datos para responderte. No necesitamos datos sensibles, como información de
              salud: te pedimos no incluirlos en el mensaje.
            </p>

            <h3 className="text-xl font-semibold text-site-ink mb-3 mt-6">
              2.2. Datos de Navegación
            </h3>
            <p className="text-lg text-site-ink leading-relaxed mb-4">
              Medimos las visitas al sitio con estadísticas agregadas (Vercel Web
              Analytics), que no usan cookies ni permiten identificarte. Registran:
            </p>
            <ul className="list-disc pl-6 text-lg text-site-ink space-y-2">
              <li>Páginas visitadas</li>
              <li>Tipo de navegador, sistema operativo y dispositivo</li>
              <li>País de origen aproximado</li>
              <li>Origen de la visita (referrer)</li>
            </ul>
            <p className="text-lg text-site-ink leading-relaxed mt-4">
              Al enviar un formulario guardamos, además, un identificador
              derivado de tu dirección IP que no permite reconstruirla, solo para
              evitar el envío masivo de mensajes.
            </p>

            <h3 className="text-xl font-semibold text-site-ink mb-3 mt-6">
              2.3. Datos en Farmateca App
            </h3>
            <p className="text-lg text-site-ink leading-relaxed mb-4">
              Si utilizas nuestra aplicación Farmateca, recopilamos:
            </p>
            <ul className="list-disc pl-6 text-lg text-site-ink space-y-2">
              <li>Correo electrónico (para autenticación)</li>
              <li>Foto de perfil (almacenada en Firebase Storage)</li>
              <li>Medicamentos favoritos (almacenados en Firestore)</li>
              <li>Historial de búsquedas (local, no sincronizado)</li>
            </ul>
          </section>

          {/* Uso de Datos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-site-ink mb-4">
              3. Uso de los Datos
            </h2>
            <p className="text-lg text-site-ink leading-relaxed mb-4">
              Utilizamos tus datos personales para:
            </p>
            <ul className="list-disc pl-6 text-lg text-site-ink space-y-2">
              <li>Responder a tus consultas y solicitudes de contacto</li>
              <li>Mejorar nuestros servicios y experiencia de usuario</li>
              <li>Analizar el uso de nuestro sitio web mediante estadísticas agregadas</li>
              <li>Enviar newsletters y comunicaciones (solo con tu consentimiento explícito)</li>
              <li>Proporcionar funcionalidades personalizadas en Farmateca (favoritos, sincronización)</li>
              <li>Cumplir con obligaciones legales y regulatorias</li>
            </ul>
            <p className="text-lg text-site-ink leading-relaxed mt-4">
              <strong>No vendemos ni compartimos tus datos personales con terceros</strong> con fines
              comerciales. Solo compartimos información con proveedores de servicios (como Firebase/Google Cloud)
              necesarios para el funcionamiento de nuestros servicios. Los proveedores del servicio de
              WhatsApp para empresas están en la sección 8.
            </p>
          </section>

          {/* Almacenamiento */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-site-ink mb-4">
              4. Almacenamiento y Seguridad
            </h2>
            <p className="text-lg text-site-ink leading-relaxed mb-4">
              Los datos del sitio web y de Farmateca se almacenan de manera segura como se indica aquí. Los del
              servicio de WhatsApp para empresas se describen en la sección 8.
            </p>
            <ul className="list-disc pl-6 text-lg text-site-ink space-y-2">
              <li>
                <strong>Firebase (Google Cloud Platform)</strong>: Región São Paulo, Brasil
              </li>
              <li>
                <strong>Cifrado</strong>: Todos los datos se transmiten mediante HTTPS (TLS 1.3) y se
                almacenan con cifrado en reposo
              </li>
              <li>
                <strong>Correo del dominio</strong>: las consultas de los formularios llegan
                además al buzón contacto@vectium.cl, alojado en nuestro servidor de correo
              </li>
              <li>
                <strong>Retención</strong>: Conservamos tus datos mientras mantengas una cuenta activa
                o según lo exija la legislación chilena. Las consultas del formulario se conservan solo
                mientras sean necesarias para responderte y dar seguimiento a tu solicitud
              </li>
            </ul>
            <p className="text-lg text-site-ink leading-relaxed mt-4">
              Implementamos medidas técnicas y organizativas para proteger tus datos contra acceso no
              autorizado, pérdida o alteración. Sin embargo, ningún sistema es 100% seguro, por lo que
              te recomendamos usar contraseñas robustas.
            </p>
          </section>

          {/* Derechos del Usuario */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-site-ink mb-4">
              5. Tus Derechos (Ley N° 19.628 de Chile)
            </h2>
            <p className="text-lg text-site-ink leading-relaxed mb-4">
              De acuerdo con la legislación chilena, tienes derecho a:
            </p>
            <ul className="list-disc pl-6 text-lg text-site-ink space-y-2">
              <li>
                <strong>Acceso</strong>: Solicitar una copia de los datos personales que tenemos sobre ti
              </li>
              <li>
                <strong>Rectificación</strong>: Corregir datos inexactos o incompletos
              </li>
              <li>
                <strong>Cancelación</strong>: Solicitar la eliminación de tus datos personales
              </li>
              <li>
                <strong>Oposición</strong>: Oponerte al tratamiento de tus datos para fines específicos
              </li>
              <li>
                <strong>Portabilidad</strong>: Recibir tus datos en formato estructurado y transferible
              </li>
            </ul>
            <p className="text-lg text-site-ink leading-relaxed mt-4">
              Para ejercer cualquiera de estos derechos, contáctanos en{" "}
              <a href="mailto:contacto@vectium.cl" className="text-site-accent hover:underline">
                contacto@vectium.cl
              </a>
              . Responderemos tu solicitud en un plazo máximo de 2 días hábiles.
            </p>
          </section>

          {/* Cookies */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-site-ink mb-4">
              6. Uso de Cookies
            </h2>
            <p className="text-lg text-site-ink leading-relaxed mb-4">
              Usamos solo lo necesario para que el sitio funcione:
            </p>
            <ul className="list-disc pl-6 text-lg text-site-ink space-y-2">
              <li>
                <strong>Cookies y almacenamiento esenciales</strong>: Necesarios para el funcionamiento
                del sitio (autenticación en Farmateca, preferencia de tema claro u oscuro)
              </li>
              <li>
                <strong>Sin cookies analíticas ni publicitarias</strong>: las estadísticas de visitas
                del punto 2.2 no instalan cookies ni te siguen entre sitios
              </li>
            </ul>
            <p className="text-lg text-site-ink leading-relaxed mt-4">
              Puedes configurar tu navegador para rechazar cookies, aunque esto puede afectar la
              funcionalidad del sitio.
            </p>
          </section>

          {/* Menores de Edad */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-site-ink mb-4">
              7. Menores de Edad
            </h2>
            <p className="text-lg text-site-ink leading-relaxed">
              Nuestros servicios están dirigidos a mayores de 18 años. Si eres menor de edad, debes
              contar con el consentimiento de tus padres o tutores legales para usar nuestros servicios.
              Farmateca es una herramienta educativa que debe usarse bajo supervisión profesional.
            </p>
          </section>

          {/* WhatsApp para empresas */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-site-ink mb-4">
              8. Servicio de WhatsApp para Empresas
            </h2>
            <p className="text-lg text-site-ink leading-relaxed mb-4">
              Vectium ofrece a negocios un servicio para atender a sus clientes por WhatsApp, conectado a la plataforma WhatsApp Business de Meta. Cuando le escribes al WhatsApp de un negocio que usa este servicio, <strong>ese negocio es el responsable de tus datos</strong> y Vectium los trata por encargo suyo, según sus instrucciones.
            </p>
            <p className="text-lg text-site-ink leading-relaxed mb-4">
              Datos que tratamos en este servicio:
            </p>
            <ul className="list-disc pl-6 text-lg text-site-ink space-y-2 mb-4">
              <li>Tu número de teléfono y tu nombre de perfil de WhatsApp</li>
              <li>El contenido de los mensajes que intercambias con el negocio</li>
              <li>Los datos que entregas para tu pedido o solicitud: productos, nombre, dirección y ubicación, si la compartes</li>
              <li>El estado de los mensajes (enviado, entregado, leído)</li>
              <li>Del negocio: los identificadores de su cuenta de WhatsApp Business, su número, sus plantillas y los permisos de acceso que nos entrega</li>
            </ul>
            <p className="text-lg text-site-ink leading-relaxed mb-4">
              Los usamos solo para prestar el servicio al negocio: responder consultas, registrar pedidos o solicitudes, enviar avisos relacionados y mantener la seguridad. Parte de las respuestas puede darlas un asistente automático con inteligencia artificial; siempre puedes pedir hablar con una persona.
            </p>
            <p className="text-lg text-site-ink leading-relaxed mb-4">
              Los reciben el negocio al que le escribes, Meta (que opera WhatsApp) y los proveedores que hacen funcionar el servicio: Supabase (base de datos), Vercel (alojamiento) y Anthropic (inteligencia artificial). Algunos están fuera de Chile. <strong>No vendemos estos datos ni los usamos para publicidad propia.</strong>
            </p>
            <p className="text-lg text-site-ink leading-relaxed mb-4">
              Te pedimos no enviar por este medio datos sensibles que no sean necesarios para tu solicitud. Conservamos los datos mientras sean necesarios para prestar el servicio al negocio o para cumplir obligaciones legales; después se eliminan.
            </p>
          </section>

          {/* Eliminación de datos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-site-ink mb-4">
              9. Eliminación de tus Datos
            </h2>
            <p className="text-lg text-site-ink leading-relaxed mb-4">
              Puedes pedir que eliminemos tus datos, incluidos los del servicio de WhatsApp, escribiendo a <a href="mailto:contacto@vectium.cl" className="text-site-accent hover:underline">contacto@vectium.cl</a>. Los pasos, los plazos y lo que se elimina están en{" "}
              <a href="/eliminacion-de-datos" className="text-site-accent hover:underline">Eliminación de datos</a>.
            </p>
          </section>

          {/* Cambios */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-site-ink mb-4">
              10. Cambios a esta Política
            </h2>
            <p className="text-lg text-site-ink leading-relaxed">
              Podemos actualizar esta Política de Privacidad ocasionalmente. Los cambios se publicarán
              en esta página con la fecha de "Última actualización" al inicio del documento. Te
              recomendamos revisarla periódicamente. El uso continuado de nuestros servicios después de
              los cambios constituye tu aceptación de la política actualizada.
            </p>
          </section>

          {/* Contacto */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-site-ink mb-4">
              11. Contacto
            </h2>
            <p className="text-lg text-site-ink leading-relaxed mb-4">
              Si tienes preguntas sobre esta Política de Privacidad o deseas ejercer tus derechos,
              contáctanos:
            </p>
            <div className="bg-site-surface p-6 rounded-lg border border-site-border">
              <p className="text-lg text-site-ink font-semibold">Vectium SpA</p>
              <p className="text-lg text-site-ink mt-2">RUT: 78.312.836-5</p>
              <p className="text-lg text-site-ink mt-2">
                Email:{" "}
                <a href="mailto:contacto@vectium.cl" className="text-site-accent hover:underline">
                  contacto@vectium.cl
                </a>
              </p>
              <p className="text-lg text-site-ink">
                Domicilio: El Trovador 4280, Oficina 307, Las Condes, Región Metropolitana, Chile
              </p>
            </div>
          </section>
        </article>
        </div>
      </div>
    </div>
  );
}
