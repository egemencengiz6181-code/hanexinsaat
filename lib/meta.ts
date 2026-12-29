import type { Metadata } from "next";
import { content, type Slug } from "./content";
import { otherLangPath, routes, site, type Lang } from "./site";

export function pageMeta(lang: Lang, key: "home" | "about" | "projects" | "contact", slug?: Slug): Metadata {
  const c = content[lang];
  let [title, description] = c.meta[key];
  let path: string = routes[lang][key];
  if (slug) {
    const p = c.projects.find((x) => x.slug === slug)!;
    title = `${p.name} | ${lang === "tr" ? "Hanex İnşaat" : "Hanex Construction"}`;
    description = p.body[0];
    path += slug + "/";
  }
  const alt = otherLangPath(path, lang);
  const trPath = lang === "tr" ? path : alt;
  const enPath = lang === "tr" ? alt : path;
  return {
    metadataBase: new URL(site.url), title, description,
    alternates: { canonical: path, languages: { tr: trPath, en: enPath, "x-default": trPath } },
    openGraph: { title, description, url: path, siteName: "Hanex İnşaat", locale: lang === "tr" ? "tr_TR" : "en_US", type: "website", images: [{ url: "/img/og.jpg", width: 1200, height: 630 }] },
  };
}
