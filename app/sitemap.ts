import type { MetadataRoute } from "next";
import { slugs } from "@/lib/content";
import { otherLangPath, routes, site } from "@/lib/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const tr = [...Object.values(routes.tr), ...slugs.map((s) => `${routes.tr.projects}${s}/`)];
  return tr.flatMap((p) => [p, otherLangPath(p, "tr")]).map((p) => ({ url: site.url + p }));
}
