import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getContent } from "@/lib/store";
import { whatsappLink } from "@/lib/utils";

export default async function SiteLayout({ children }) {
  const { settings } = await getContent();
  const whatsapp = whatsappLink(settings.whatsapp);

  return (
    <>
      <Header brandName={settings.brandName} />
      <main>{children}</main>
      <Footer settings={settings} />
      {whatsapp && (
        <a href={whatsapp} target="_blank" rel="noreferrer" className="whatsapp">
          WhatsApp
        </a>
      )}
    </>
  );
}
