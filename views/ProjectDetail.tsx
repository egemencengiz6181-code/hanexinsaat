import { Facts, Head, PageHero } from "@/components/Blocks";
import Gallery from "@/components/Gallery";
import ProjectCard from "@/components/ProjectCard";
import { content, type Slug } from "@/lib/content";
import type { Lang } from "@/lib/site";

export default function ProjectDetail({ lang, slug }: { lang: Lang; slug: Slug }) {
  const c = content[lang];
  const p = c.projects.find((x) => x.slug === slug)!;
  return (
    <>
      <PageHero img={p.hero} title={p.name} sub={`${c.status[p.status]}, ${p.place}`} />
      <section className="wrap sec two"><h2>{p.title}</h2><div className="prose">{p.body.map((b) => <p key={b}>{b}</p>)}</div></section>
      <section className="wrap"><Facts items={p.facts} /></section>
      <section className="wrap sec"><Head title={c.detail.gallery} /><Gallery name={p.name} groups={[{ label: c.detail.gallery, images: p.gallery }]} t={c.detail} /></section>
      <section className="wrap sec-b"><Head title={c.detail.next} /><div className="cards pair">{c.projects.filter((x) => x.slug !== slug).map((x) => <ProjectCard key={x.slug} p={x} lang={lang} status={c.status[x.status]} />)}</div></section>
    </>
  );
}
