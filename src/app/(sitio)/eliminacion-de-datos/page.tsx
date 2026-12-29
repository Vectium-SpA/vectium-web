import type { Metadata } from "next";
import { DocumentoLegal, type Bloque } from "@/components/site/DocumentoLegal";
import { alternativas } from "@/lib/idioma/metadatos";

// Es la «URL de instrucciones para eliminar datos» que pide Meta en la app. Si cambia, cambia /en/data-deletion.

export const metadata: Metadata = {
  alternates: alternativas("/eliminacion-de-datos"),
  title: "Eliminación de Datos | Vectium SpA",
  description: "Cómo pedir a Vectium SpA que elimine tus datos personales, incluidos los del servicio de WhatsApp.",
};

const bloques: Bloque[] = [
  { h2: "1. Cómo pedirlo" },
  { p: "Escribe a [contacto@vectium.cl](mailto:contacto@vectium.cl?subject=Eliminaci%C3%B3n%20de%20datos) con el asunto «Eliminación de datos» e indica:" },
  { ul: [
    "El servicio: WhatsApp de un negocio, formulario del sitio, diagnóstico, boletín o Farmateca",
    "Si es por WhatsApp: el número con el que escribiste, con código de país, y el nombre del negocio",
    "En los demás casos: el correo o el teléfono que usaste",
  ] },
  { p: "Podemos pedirte que confirmes que el número o el correo es tuyo, para no eliminar los datos de otra persona. No necesitas dar un motivo y no tiene costo." },
  { h2: "2. Plazo" },
  { p: "Respondemos en un máximo de **2 días hábiles** y te avisamos cuando la eliminación esté hecha." },
  { h2: "3. Qué se elimina" },
  { ul: [
    "**WhatsApp de un negocio**: tu número, tu nombre, los mensajes, y la dirección y la ubicación guardadas en la conversación. El negocio es el responsable de esos datos, así que le informamos de tu solicitud; también puedes pedírselo directamente",
    "**Formulario, diagnóstico y boletín**: los datos que enviaste y las respuestas asociadas",
    "**Farmateca**: tu cuenta y sus datos. Los pasos están en [Eliminar cuenta de Farmateca](/farmateca/eliminar-cuenta)",
  ] },
  { h2: "4. Qué se puede conservar" },
  { p: "Solo lo que la ley obligue a guardar, como los documentos tributarios de una compra, y por el tiempo que ella exija. Los mensajes que quedan en tu teléfono o en WhatsApp los administras tú, desde la aplicación." },
  { h2: "5. Si eres un negocio que conectó su WhatsApp" },
  { p: "Puedes quitarle el acceso a Vectium cuando quieras desde la configuración de tu portafolio comercial de Meta, y pedirnos por correo que eliminemos los datos de tu cuenta y de tus conversaciones." },
  { h2: "6. Contacto" },
  { ficha: ["**Vectium SpA**", "RUT: 78.312.836-5", "Email: [contacto@vectium.cl](mailto:contacto@vectium.cl)", "Domicilio: El Trovador 4280, Oficina 307, Las Condes, Región Metropolitana, Chile", "[Política de Privacidad](/privacidad)"] },
];

export default function EliminacionDeDatosPage() {
  return (
    <DocumentoLegal
      badge="ÚLTIMA ACTUALIZACIÓN: DICIEMBRE 2026"
      title="Eliminación de Datos"
      description="Cómo pedir que eliminemos los datos personales que tratamos en nuestros servicios."
      bloques={bloques}
    />
  );
}
