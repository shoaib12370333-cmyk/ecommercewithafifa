import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/store";
import { CallToAction, PageHead } from "@/components/Sections";
import { lines, paragraphs } from "@/lib/utils";

async function find(params) {
  const { slug } = await params;
  const content = await getContent();
  return { ...content, service: content.services.find((s) => s.slug === slug) };
}

export async function generateMetadata({ params }) {
  const { service } = await find(params);
  return service ? { title: service.title, description: service.summary } : {};
}

export default async function ServicePage({ params }) {
  const { service, settings } = await find(params);
  if (!service) notFound();
  const includes = lines(service.includes);

  return (
    <>
      <PageHead title={service.title} text={service.summary}>
        <p className="crumbs"><Link href="/services">← All services</Link></p>
      </PageHead>
      <section className="section">
        <div className="wrap narrow article">
          {paragraphs(service.details).map((p, i) => <p key={i}>{p}</p>)}
          {includes.length > 0 && (
            <>
              <h2>What&apos;s included</h2>
              <ul className="check-list">
                {includes.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </>
          )}
          <h3>{service.price ? `Starting from ${service.price}` : "Price: custom quote"}</h3>
          <Link href="/contact" className="btn btn-primary">Ask about this service</Link>
        </div>
      </section>
      <CallToAction settings={settings} />
    </>
  );
}
