import Link from "next/link";
import { getContent } from "@/lib/store";
import { CallToAction, PageHead } from "@/components/Sections";

export const metadata = { title: "Results" };

export default async function ResultsPage() {
  const { settings, results } = await getContent();
  return (
    <>
      <PageHead eyebrow="Results" title="Work and examples" text="Results vary by product, market and competition, and past results are not a promise of future sales." />
      <section className="section">
        <div className="wrap">
          {results.length === 0 ? (
            <div className="empty">
              <h3>Case studies are coming soon</h3>
              <p>In the meantime, ask me how I would approach your store.</p>
              <Link href="/contact" className="btn btn-primary">Get in touch</Link>
            </div>
          ) : (
            <div className="grid">
              {results.map((r) => (
                <article key={r.id} className="card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {r.image && <img src={r.image} alt={r.title} className="result-img" loading="lazy" />}
                  <h3>{r.title}</h3>
                  <p>{r.description}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <CallToAction settings={settings} />
    </>
  );
}
