import { DocumentoLegal, type Bloque } from "@/components/site/DocumentoLegal";
import { metadatosEn } from "@/lib/idioma/metadatos";

// Traducción de /privacidad. Si cambia esa página, cambia esta.

export const metadata = metadatosEn(
  "/privacidad",
  "Privacy policy",
  "How Vectium SpA protects and manages your personal data under Chilean law."
);

const bloques: Bloque[] = [
  { aviso: [{ p: "This translation is provided for convenience. If there is any difference, the [Spanish version](/privacidad) prevails." }] },
  { h2: "1. Introduction" },
  { p: "Vectium SpA (hereinafter, “Vectium”, “we” or “the company”), Chilean tax ID (RUT) 78.312.836-5, with its registered address at El Trovador 4280, Office 307, Las Condes, Santiago Metropolitan Region, Chile, is the controller of your personal data, respects your privacy and is committed to protecting it. This Privacy Policy explains how we collect, use, store and protect your information in accordance with Chilean Law No. 19.628 on the Protection of Private Life and its amendments, including Law No. 21.719 from its entry into force on October 15, 2027." },
  { h2: "2. Data we collect" },
  { h3: "2.1. Contact information" },
  { p: "Through the quote form and the other forms on the site, we collect:" },
  { ul: ["Name", "Email address or WhatsApp number, whichever you prefer to leave", "What you mark as needed", "Message or inquiry, if you write one"] },
  { p: "We use this data to reply to you. We do not need sensitive data, such as health information: please do not include it in the message." },
  { h3: "2.2. Browsing data" },
  { p: "We measure visits to the site with aggregate statistics (Vercel Web Analytics), which use no cookies and cannot identify you. They record:" },
  { ul: ["Pages visited", "Browser type, operating system and device", "Approximate country of origin", "Source of the visit (referrer)"] },
  { p: "When you submit a form we also store an identifier derived from your IP address, from which the address cannot be reconstructed, solely to prevent bulk message sending." },
  { h3: "2.3. Data in the Farmateca app" },
  { p: "If you use our Farmateca application, we collect:" },
  { ul: ["Email address (for authentication)", "Profile photo (stored in Firebase Storage)", "Favorite medicines (stored in Firestore)", "Search history (local, not synced)"] },
  { h2: "3. Use of data" },
  { p: "We use your personal data to:" },
  { ul: ["Answer your inquiries and contact requests", "Improve our services and user experience", "Analyze the use of our website through aggregate statistics", "Send newsletters and communications (only with your explicit consent)", "Provide personalized features in Farmateca (favorites, syncing)", "Comply with legal and regulatory obligations"] },
  { p: "**We do not sell or share your personal data with third parties** for commercial purposes. We only share information with service providers (such as Firebase/Google Cloud) needed to run our services. The providers of the WhatsApp service for businesses are listed in section 8." },
  { h2: "4. Storage and security" },
  { p: "Data from the website and Farmateca is stored securely as described here. Data from the WhatsApp service for businesses is covered in section 8." },
  { ul: ["**Firebase (Google Cloud Platform)**: São Paulo region, Brazil", "**Encryption**: All data is transmitted over HTTPS (TLS 1.3) and stored with encryption at rest", "**Domain email**: form inquiries also reach the contacto@vectium.cl mailbox, hosted on our mail server", "**Retention**: We keep your data while you have an active account or as required by Chilean law. Form inquiries are kept only as long as needed to answer you and follow up on your request"] },
  { p: "We implement technical and organizational measures to protect your data against unauthorized access, loss or alteration. However, no system is 100% secure, so we recommend using strong passwords." },
  { h2: "5. Your rights (Chilean Law No. 19.628)" },
  { p: "Under Chilean law, you have the right to:" },
  { ul: ["**Access**: Request a copy of the personal data we hold about you", "**Rectification**: Correct inaccurate or incomplete data", "**Erasure**: Request the deletion of your personal data", "**Objection**: Object to the processing of your data for specific purposes", "**Portability**: Receive your data in a structured, transferable format"] },
  { p: "To exercise any of these rights, contact us at [contacto@vectium.cl](mailto:contacto@vectium.cl). We will answer your request within a maximum of 2 business days." },
  { h2: "6. Use of cookies" },
  { p: "We use only what is needed for the site to work:" },
  { ul: ["**Essential cookies and storage**: Needed for the site to work (authentication in Farmateca, light or dark theme preference)", "**No analytics or advertising cookies**: the visit statistics in section 2.2 do not install cookies or track you across sites"] },
  { p: "You can set your browser to reject cookies, although this may affect how the site works." },
  { h2: "7. Minors" },
  { p: "Our services are intended for people over 18. If you are a minor, you must have the consent of your parents or legal guardians to use our services. Farmateca is an educational tool that must be used under professional supervision." },
  { h2: "8. WhatsApp service for businesses" },
  { p: "Vectium offers businesses a service to assist their customers over WhatsApp, connected to Meta's WhatsApp Business platform. When you write to the WhatsApp number of a business that uses this service, **that business is the controller of your data** and Vectium processes it on its behalf, following its instructions." },
  { p: "Data we process in this service:" },
  { ul: ["Your phone number and your WhatsApp profile name", "The content of the messages you exchange with the business", "The data you provide for your order or request: products, name, address and location, if you share it", "Message status (sent, delivered, read)", "From the business: its WhatsApp Business account identifiers, phone number, templates and the access permissions it grants us"] },
  { p: "We use it only to provide the service to the business: answering inquiries, recording orders or requests, sending related notices and maintaining security. Some replies may come from an automated assistant that uses artificial intelligence; you can always ask to speak with a person." },
  { p: "It is received by the business you write to, Meta (which operates WhatsApp) and the providers that run the service: Supabase (database), Vercel (hosting) and Anthropic (artificial intelligence). Some of them are outside Chile. **We do not sell this data or use it for our own advertising.**" },
  { p: "Please do not send sensitive data that is not needed for your request through this channel. We keep the data for as long as needed to provide the service to the business or to comply with legal obligations; it is then deleted." },
  { h2: "9. Deletion of your data" },
  { p: "You can ask us to delete your data, including data from the WhatsApp service, by writing to [contacto@vectium.cl](mailto:contacto@vectium.cl). The steps, time frames and what is deleted are described in [Data deletion](/en/data-deletion)." },
  { h2: "10. Changes to this policy" },
  { p: "We may update this Privacy Policy from time to time. Changes will be published on this page with the “Last updated” date at the top of the document. We recommend reviewing it periodically. Continued use of our services after the changes constitutes your acceptance of the updated policy." },
  { h2: "11. Contact" },
  { p: "If you have questions about this Privacy Policy or wish to exercise your rights, contact us:" },
  { ficha: ["**Vectium SpA**", "RUT: 78.312.836-5", "Email: [contacto@vectium.cl](mailto:contacto@vectium.cl)", "Address: El Trovador 4280, Office 307, Las Condes, Santiago Metropolitan Region, Chile"] },
];

export default function Page() {
  return (
    <DocumentoLegal
      badge="ÚLTIMA ACTUALIZACIÓN: DICIEMBRE 2026"
      title="Política de Privacidad"
      description="En Vectium SpA nos comprometemos a proteger tu privacidad y manejar tus datos personales de manera responsable."
      bloques={bloques}
    />
  );
}
