import { getContent } from "@/lib/store";
import { CallToAction, PageHead, Pricing, ServiceGrid } from "@/components/Sections";

export const metadata = {
  title: "Services and Pricing",
  description: "Online store management, product research, listing optimization and marketplace support.",
};

export default async function ServicesPage() {
  const { settings, services, packages } = await getContent();
  return (
    <>
      <PageHead eyebrow="Services" title="How I can help your store" text="From finding products to answering buyers, choose the help you need." />
      <section className="section">
        <div className="wrap">
          <ServiceGrid services={services} />
        </div>
      </section>
      <Pricing packages={packages} />
      <CallToAction settings={settings} />
    </>
  );
}
