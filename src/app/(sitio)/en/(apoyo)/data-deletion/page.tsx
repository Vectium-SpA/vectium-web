import { DocumentoLegal, type Bloque } from "@/components/site/DocumentoLegal";
import { metadatosEn } from "@/lib/idioma/metadatos";

// Traducción de /eliminacion-de-datos. Si cambia esa página, cambia esta.

export const metadata = metadatosEn(
  "/eliminacion-de-datos",
  "Data deletion",
  "How to ask Vectium SpA to delete your personal data, including data from the WhatsApp service."
);

const bloques: Bloque[] = [
  { aviso: [{ p: "This translation is provided for convenience. If there is any difference, the [Spanish version](/eliminacion-de-datos) prevails." }] },
  { h2: "1. How to request it" },
  { p: "Write to [contacto@vectium.cl](mailto:contacto@vectium.cl?subject=Data%20deletion) with the subject “Data deletion” and tell us:" },
  { ul: [
    "The service: a business's WhatsApp, website form, assessment, newsletter or Farmateca",
    "For WhatsApp: the number you wrote from, with country code, and the name of the business",
    "In all other cases: the email address or phone number you used",
  ] },
  { p: "We may ask you to confirm that the number or email is yours, so that we do not delete someone else's data. You do not need to give a reason and it is free of charge." },
  { h2: "2. Time frame" },
  { p: "We answer within a maximum of **2 business days** and let you know when the deletion is done." },
  { h2: "3. What is deleted" },
  { ul: [
    "**A business's WhatsApp**: your number, your name, the messages, and the address and location stored in the conversation. The business is the controller of that data, so we inform it of your request; you can also ask it directly",
    "**Website form, assessment and newsletter**: the data you submitted and the related answers",
    "**Farmateca**: your account and its data. The steps are in [Delete Farmateca account](/farmateca/eliminar-cuenta) (in Spanish)",
  ] },
  { h2: "4. What may be kept" },
  { p: "Only what the law requires us to keep, such as the tax documents of a purchase, and for as long as it requires. The messages that remain on your phone or in WhatsApp are managed by you, from the app." },
  { h2: "5. If you are a business that connected its WhatsApp" },
  { p: "You can remove Vectium's access at any time from the settings of your Meta business portfolio, and ask us by email to delete the data of your account and your conversations." },
  { h2: "6. Contact" },
  { ficha: ["**Vectium SpA**", "RUT: 78.312.836-5", "Email: [contacto@vectium.cl](mailto:contacto@vectium.cl)", "Address: El Trovador 4280, Office 307, Las Condes, Santiago Metropolitan Region, Chile", "[Privacy Policy](/en/privacy)"] },
];

export default function Page() {
  return (
    <DocumentoLegal
      badge="ÚLTIMA ACTUALIZACIÓN: DICIEMBRE 2026"
      title="Eliminación de Datos"
      description="Cómo pedir que eliminemos los datos personales que tratamos en nuestros servicios."
      bloques={bloques}
    />
  );
}
