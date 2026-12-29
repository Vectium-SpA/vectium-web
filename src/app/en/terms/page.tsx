import { DocumentoLegal, type Bloque } from "@/components/site/DocumentoLegal";
import { metadatosEn } from "@/lib/idioma/metadatos";

// Traducción de /terminos. Si cambia esa página, cambia esta.

export const metadata = metadatosEn(
  "/terminos",
  "Terms of use",
  "Terms of use of Vectium SpA's digital services in Chile."
);

const bloques: Bloque[] = [
  { aviso: [{ p: "This translation is provided for convenience. If there is any difference, the [Spanish version](/terminos) prevails." }] },
  { h2: "1. Acceptance of the terms" },
  { p: "By accessing and using the vectium.cl website and our mobile applications (including Farmateca), you agree to comply with these Terms of Use. If you disagree with any of these conditions, please do not use our services." },
  { p: "These terms constitute a binding legal agreement between you (the “User”) and Vectium SpA (“Vectium”, “we”, “the company”). We reserve the right to modify these terms at any time, and your continued use constitutes acceptance of the changes." },
  { h2: "2. Description of the services" },
  { p: "Vectium SpA offers the following services:" },
  { h3: "2.1. Software development" },
  { ul: ["Custom software development for companies and organizations", "Design and development of responsive websites", "Native and hybrid mobile applications (Android, iOS)", "Business systems and cloud solutions"] },
  { h3: "2.2. Farmateca" },
  { p: "Farmateca is a drug reference application that provides reference information on medicines and pharmacological compounds available in Chile. **The information provided is exclusively educational and does NOT replace consulting health professionals.** You must always verify the information with official sources such as Chile's Public Health Institute (ISP)." },
  { h3: "2.3. WhatsApp for businesses" },
  { p: "We connect a business's WhatsApp to customer service and ordering systems through Meta's WhatsApp Business platform. The business owns its account and phone number, is responsible for the content it sends and must comply with the WhatsApp Business terms and policies, including messaging only people who agreed to receive its messages. Data processing is described in the [Privacy Policy](/en/privacy). WhatsApp is a Meta service; Vectium does not control its availability." },
  { h2: "3. Permitted use" },
  { p: "By using our services, you undertake to:" },
  { ul: ["Use the services for legal and legitimate purposes", "Provide truthful and up-to-date information when contacting us", "Respect the intellectual property rights of Vectium and third parties", "Not attempt to access unauthorized systems or data", "Not use scraping techniques, bots or automated tools without authorization", "In Farmateca: use the information only for professional or educational reference"] },
  { h3: "3.1. Prohibited use" },
  { p: "The following is expressly prohibited:" },
  { ul: ["Reverse engineering our applications", "Distributing, sublicensing or selling our software without authorization", "Using our services to transmit illegal, malicious or fraudulent content", "Attempting to compromise the security or integrity of our systems", "Using Farmateca's information for self-medication or for prescribing without a medical license"] },
  { h2: "4. Intellectual property" },
  { p: "All content available in our services, including but not limited to:" },
  { ul: ["Source code and software architecture", "Visual design, logos, trademarks and graphic elements", "Databases (including the Farmateca database)", "Texts, documentation and educational materials", "User interfaces and user experience (UI/UX)"] },
  { p: "Is the exclusive property of **Vectium SpA © 2025-2026**. All rights reserved. Any unauthorized use is subject to legal action under Chilean intellectual property law (Law No. 17.336)." },
  { h2: "5. Limitation of liability" },
  { h3: "5.1. Services “as is”" },
  { p: "Our services are provided “as is” and “as available”. We do not guarantee:" },
  { ul: ["Uninterrupted 24/7 availability (scheduled maintenance may occur)", "Total absence of errors or defects in the software", "Compatibility with all devices and browsers", "Specific results from the use of our services"] },
  { h3: "5.2. Farmateca - Medical disclaimer" },
  { aviso: [
    { p: "**⚠️ IMPORTANT NOTICE:**" },
    { p: "Farmateca provides educational and reference information. **It does NOT constitute medical advice, diagnosis or treatment.** Users must always:" },
    { ul: ["Consult qualified health professionals", "Verify the information with ISP Chile and official sources", "Not self-medicate based solely on this information", "Read the official medicine package leaflets"] },
  ] },
  { p: "Vectium SpA is not responsible for medical decisions made on the basis of Farmateca's information. Use of this application is at your own risk and responsibility." },
  { h3: "5.3. Limits of liability" },
  { p: "To the maximum extent permitted by Chilean law, Vectium SpA will not be liable for indirect, incidental, special, consequential or punitive damages, including loss of profits, data or use, resulting from the use of or inability to use our services." },
  { h2: "6. Privacy and personal data" },
  { p: "The processing of your personal data is governed by our [Privacy Policy](/en/privacy). By using our services, you accept the processing of your data in accordance with that policy and Chilean Law No. 19.628." },
  { h2: "7. Changes to the terms" },
  { p: "We reserve the right to modify these Terms of Use at any time. Changes will be published on this page with the “Last updated” date at the top. Substantial changes will be announced through a prominent notice on the website. Your continued use of our services after the changes constitutes your acceptance of the updated terms." },
  { h2: "8. Termination of service" },
  { p: "We may suspend or terminate your access to our services, without prior notice, if:" },
  { ul: ["You breach any of these Terms of Use", "Your conduct is harmful to other users or to Vectium", "It is required by law or a court order", "We decide to discontinue the service (with reasonable prior notice)"] },
  { h2: "9. Governing law and jurisdiction" },
  { p: "These Terms of Use are governed by the laws of the Republic of Chile. Any dispute arising in connection with these terms will be resolved exclusively by the ordinary courts of justice of Santiago, Chile, with the parties waiving any other forum or jurisdiction to which they may be entitled." },
  { h2: "10. Contact" },
  { p: "If you have questions about these Terms of Use, you can contact us:" },
  { ficha: ["**Vectium SpA**", "Email: [contacto@vectium.cl](mailto:contacto@vectium.cl)", "Website: https://vectium.cl", "Address: El Trovador 4280, Office 307, Las Condes, Santiago Metropolitan Region, Chile"] },
  { h2: "11. Severability" },
  { p: "If any provision of these Terms of Use is declared invalid or unenforceable by a competent court, that provision will be modified to the extent necessary to make it valid and enforceable, or removed if it cannot be modified. The remaining provisions will remain in full force and effect." },
];

export default function Page() {
  return (
    <DocumentoLegal
      badge="ÚLTIMA ACTUALIZACIÓN: DICIEMBRE 2026"
      title="Términos de Uso"
      description="Condiciones que rigen el uso de nuestros servicios digitales, sitio web y aplicaciones."
      bloques={bloques}
    />
  );
}
