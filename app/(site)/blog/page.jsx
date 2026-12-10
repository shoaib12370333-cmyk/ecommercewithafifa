import Link from "next/link";
import { getContent } from "@/lib/store";
import { PageHead } from "@/components/Sections";

export const metadata = { title: "Blog", description: "Practical tips for online sellers." };

export default async function BlogPage() {
  const { posts } = await getContent();
  const sorted = [...posts].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  return (
    <>
      <PageHead eyebrow="Blog" title="Tips for online sellers" text="Short, practical guides you can use today." />
      <section className="section">
        <div className="wrap">
          {sorted.length === 0 ? (
            <div className="empty">New articles are coming soon.</div>
          ) : (
            <div className="grid">
              {sorted.map((p) => (
                <Link key={p.id} href={`/blog/${p.slug}`} className="card">
                  <span className="meta">{p.date}</span>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="card-foot">Read article →</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
