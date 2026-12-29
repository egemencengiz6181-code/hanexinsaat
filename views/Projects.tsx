import { PageHero } from "@/components/Blocks";
import ProjectList from "@/components/ProjectList";
import { content } from "@/lib/content";
import type { Lang } from "@/lib/site";

export default function Projects({ lang }: { lang: Lang }) {
  const c = content[lang];
  return <><PageHero img="dis-14" title={c.projectsPage.title} /><section className="wrap sec"><ProjectList lang={lang} projects={c.projects} t={c.projectsPage} status={c.status} /></section></>;
}
