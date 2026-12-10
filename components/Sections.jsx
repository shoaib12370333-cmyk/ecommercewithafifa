import Link from "next/link";
import { lines, whatsappLink } from "@/lib/utils";

export function Heading({ eyebrow, title, text }) {
  return (
    <div className="section-head">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function PageHead({ eyebrow, title, text, children }) {
  return (
    <div className="page-head">
      <div className="wrap">
        {children}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
      </div>
    </div>
  );
}

export function ServiceGrid({ services }) {
  return (
    <div className="grid">
      {services.map((s, i) => (
        <Link key={s.id} href={`/services/${s.slug}`} className="card">
          <span className="card-num">{String(i + 1).padStart(2, "0")}</span>
          <h3>{s.title}</h3>
          <p>{s.summary}</p>
          <span className="card-foot">
            <span className="price-tag">{s.price ? `From ${s.price}` : "Custom quote"}</span>
            <span>Learn more →</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

export function Pricing({ packages }) {
  if (!packages.length) return null;
  return (
    <section className="section alt" id="pricing">
      <div className="wrap">
        <Heading eyebrow="Pricing" title="Choose how we work together" text="Every store is different, so we agree on the scope and price before any work starts." />
        <div className="grid">
          {packages.map((p) => {
            const featured = String(p.featured).trim().toLowerCase() === "yes";
            return (
              <div key={p.id} className={featured ? "card package featured" : "card package"}>
                {featured && <span className="badge">Most popular</span>}
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <div className="amount">{p.price || "Custom quote"}</div>
                <ul className="check-list">
                  {lines(p.features).map((f) => <li key={f}>{f}</li>)}
                </ul>
                <Link href="/contact" className={featured ? "btn btn-primary" : "btn btn-outline"}>Get started</Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Stats({ stats }) {
  if (!stats.length) return null;
  return (
    <section className="section alt">
      <div className="wrap stats">
        {stats.map((s) => (
          <div key={s.id}>
            <strong>{s.value}</strong>
            {s.label}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Testimonials({ testimonials }) {
  if (!testimonials.length) return null;
  return (
    <section className="section">
      <div className="wrap">
        <Heading eyebrow="Reviews" title="What clients say" />
        <div className="grid">
          {testimonials.map((t) => (
            <figure key={t.id} className="card" style={{ margin: 0 }}>
              <blockquote className="quote">“{t.quote}”</blockquote>
              <figcaption className="card-foot">
                <span>{t.name}{t.role ? `, ${t.role}` : ""}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faqs({ faqs }) {
  if (!faqs.length) return null;
  return (
    <section className="section">
      <div className="wrap narrow">
        <Heading eyebrow="FAQ" title="Common questions" />
        {faqs.map((f) => (
          <details key={f.id} className="faq">
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function CallToAction({ settings }) {
  const whatsapp = whatsappLink(settings.whatsapp);
  return (
    <section className="section">
      <div className="wrap">
        <div className="cta">
          <h2>Ready to grow your store?</h2>
          <p>Tell me about your store and your goals. The first consultation is free, with no commitment.</p>
          <div className="actions center">
            <Link href="/contact" className="btn btn-accent">Book a free consultation</Link>
            {whatsapp && <a href={whatsapp} target="_blank" rel="noreferrer" className="btn btn-outline">Chat on WhatsApp</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
