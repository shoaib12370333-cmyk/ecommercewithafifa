import { getContent } from "@/lib/store";
import { CallToAction, PageHead, Stats, Testimonials } from "@/components/Sections";
import { paragraphs } from "@/lib/utils";

export const metadata = { title: "About" };

export default async function AboutPage() {
  const { settings, stats, testimonials } = await getContent();
  return (
    <>
      <PageHead eyebrow="About" title={settings.aboutTitle} />
      <section className="section">
        <div className="wrap narrow article">
          {paragraphs(settings.aboutText).map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>
      <Stats stats={stats} />
      <Testimonials testimonials={testimonials} />
      <CallToAction settings={settings} />
    </>
  );
}
