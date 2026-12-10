import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/store";
import { CallToAction, PageHead } from "@/components/Sections";
import { paragraphs } from "@/lib/utils";

async function find(params) {
  const { slug } = await params;
  const content = await getContent();
  return { ...content, post: content.posts.find((p) => p.slug === slug) };
}

export async function generateMetadata({ params }) {
  const { post } = await find(params);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function PostPage({ params }) {
  const { post, settings } = await find(params);
  if (!post) notFound();
  return (
    <>
      <PageHead title={post.title}>
        <p className="crumbs"><Link href="/blog">← All articles</Link></p>
        <p className="meta">{post.date}</p>
      </PageHead>
      <article className="section">
        <div className="wrap narrow article">
          {paragraphs(post.body).map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </article>
      <CallToAction settings={settings} />
    </>
  );
}
