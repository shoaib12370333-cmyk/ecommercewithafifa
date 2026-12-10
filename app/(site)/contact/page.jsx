import ContactForm from "@/components/ContactForm";
import { PageHead } from "@/components/Sections";
import { getContent } from "@/lib/store";
import { whatsappLink } from "@/lib/utils";

export const metadata = { title: "Contact" };

export default async function ContactPage() {
  const { settings, services } = await getContent();
  const whatsapp = whatsappLink(settings.whatsapp);

  return (
    <>
      <PageHead eyebrow="Contact" title="Get a free consultation" text="Tell me about your store and what you want to achieve." />
      <section className="section">
        <div className="wrap contact-grid">
          <ContactForm services={services.map((s) => s.title)} />
          <aside className="card">
            <h3>Reach me</h3>
            {settings.email && <p><a href={`mailto:${settings.email}`}>{settings.email}</a></p>}
            {whatsapp && (
              <p><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp: {settings.whatsapp}</a></p>
            )}
            <p>{settings.location}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
