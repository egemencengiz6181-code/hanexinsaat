import Link from "next/link";
import { Catalog, Facts, Head } from "@/components/Blocks";
import Hero from "@/components/Hero";
import Icon from "@/components/Icon";
import Img from "@/components/Img";
import ProjectCard from "@/components/ProjectCard";
import { content } from "@/lib/content";
import { routes, site, type Lang } from "@/lib/site";

const interiors = [17, 19, 9, 14, 3, 12].map((n) => `ic-${n}`);

export default function Home({ lang }: { lang: Lang }) {
  const c = content[lang], t = c.home, r = routes[lang];
  const bulvar = `${r.projects}hanex-bulvar/`;
  return (
    <>
      <Hero lang={lang} t={c.hero} />
      <section className="wrap intro">
        <p className="statement">{t.intro}</p>
        <Link className="link" href={r.about}>{t.introLink}<Icon name="arrow" /></Link>
      </section>

      <section className="residence">
        <div className="wrap two">
          <h2>{t.featureTitle}</h2>
          <div>
            <p>{c.projects[0].body[0]}</p>
            <Link className="btn light" href={bulvar}>{t.featureCta}<Icon name="arrow" /></Link>
          </div>
        </div>
        <div className="wrap residence-img"><Img name="dis-17" alt="" sizes="92vw" /></div>
        <div className="wrap"><Facts items={t.stats} /></div>
      </section>

      <section className="sec interiors">
        <div className="wrap"><Head title={t.interiorTitle} href={`${bulvar}#galeri`} link={t.interiorLink} /></div>
        <ul className="strip" tabIndex={0} aria-label={t.interiorTitle}>{interiors.map((n) => <li key={n}><Img name={n} alt="" sizes="(max-width: 700px) 84vw, 50vw" /></li>)}</ul>
        <p className="wrap note">{c.bulvar.renderNote}</p>
      </section>

      <section className="wrap sec-b">
        <Head title={t.projectsTitle} href={r.projects} link={t.all} />
        <div className="cards lead">{c.projects.map((p) => <ProjectCard key={p.slug} p={p} lang={lang} status={c.status[p.status]} />)}</div>
      </section>

      <section className="record">
        <Img name="hanex-cephe" alt="" sizes="(max-width: 900px) 100vw, 50vw" />
        <div>
          <p className="big">{t.record.value}</p>
          <p>{t.record.text}</p>
          <Link className="link" href={r.about}>{t.recordCta}<Icon name="arrow" /></Link>
        </div>
      </section>

      <Catalog t={c.bulvar} />

      <section className="cta">
        <Img name="dis-14" alt="" />
        <div className="wrap"><h2>{t.contactTitle}</h2><p>{t.contactText}</p>
          <div className="actions"><Link className="btn fill" href={r.contact}>{c.nav.contact}<Icon name="arrow" /></Link><a className="btn light" href={site.tel}>{site.phone}</a></div>
        </div>
      </section>
    </>
  );
}
