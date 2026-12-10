import Link from "next/link";
import { getContent } from "@/lib/store";
import { CallToAction, Faqs, Heading, Pricing, ServiceGrid, Stats, Testimonials } from "@/components/Sections";

export default async function Home() {
  const { settings, services, packages, stats, testimonials, faqs } = await getContent();
  const platforms = settings.platforms.split(",").map((p) => p.trim()).filter(Boolean);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">{settings.tagline}</span>
            <h1>
              {settings.heroTitle}
              <span className="serif">{settings.heroHighlight}</span>
            </h1>
            <p className="lead">{settings.heroText}</p>
            <div className="actions">
              <Link href="/contact" className="btn btn-primary">Get a free consultation</Link>
              <Link href="/services" className="btn btn-outline">View services</Link>
            </div>
          </div>
          <div className="hero-card">
            <h2>Platforms I work with</h2>
            <ul className="chips">
              {platforms.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <h2>How it works</h2>
            <ol className="steps">
              <li>Free chat about your store and goals</li>
              <li>A clear plan and price, agreed upfront</li>
              <li>I do the work and keep you updated</li>
            </ol>
          </div>
        </div>
      </section>

      <Stats stats={stats} />

      {services.length > 0 && (
        <section className="section">
          <div className="wrap">
            <Heading eyebrow="Services" title="Everything your store needs" text="Pick one task or hand over the whole daily routine." />
            <ServiceGrid services={services.slice(0, 6)} />
            <div className="actions center" style={{ marginTop: 32 }}>
              <Link href="/services" className="btn btn-outline">All services</Link>
            </div>
          </div>
        </section>
      )}

      <Pricing packages={packages} />
      <Testimonials testimonials={testimonials} />
      <Faqs faqs={faqs} />
      <CallToAction settings={settings} />
    </>
  );
}
