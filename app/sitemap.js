import { getContent } from "@/lib/store";
import { siteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const { services, posts } = await getContent();
  const paths = [
    "",
    "/services",
    "/results",
    "/blog",
    "/about",
    "/contact",
    ...services.map((s) => `/services/${s.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
  ];
  return paths.map((p) => ({ url: siteUrl() + p }));
}
