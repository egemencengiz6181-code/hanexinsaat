import { Catalog, Facts, Head, PageHero } from "@/components/Blocks";
import ContactForm from "@/components/ContactForm";
import Gallery from "@/components/Gallery";
import Icon from "@/components/Icon";
import Img from "@/components/Img";
import Plans from "@/components/Plans";
import { bulvarGallery, content } from "@/lib/content";
import { mapsEmbed, mapsLink, site, type Lang } from "@/lib/site";

export default function Bulvar({ lang }: { lang: Lang }) {
  const c = content[lang], t = c.bulvar, p = c.projects[0];
  return (
    <>
      <PageHero img={p.hero} title={p.name} sub={t.tagline}>
        <div className="actions"><a className="btn fill" href="#form">{t.info}<Icon name="arrow" /></a><a className="btn light" href={site.catalog} target="_blank">{t.catalog} (PDF)</a></div>
      </PageHero>
      <section className="wrap sec two"><h2>{p.title}</h2><div className="prose">{p.body.map((b) => <p key={b}>{b}</p>)}</div></section>
      <section className="wrap"><Facts items={p.facts} /></section>
      <section className="wrap sec"><Head title={t.plansTitle} /><Plans plans={t.plans} /></section>
      <section className="location">
        <div className="wrap">
          <div><h2>{t.locTitle}</h2><p>{t.locText}</p>
            <dl>{t.distances.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            <address>{site.projectAddress}</address>
            <a className="link" href={mapsLink(site.projectAddress)} target="_blank" rel="noopener">{t.map}<Icon name="arrow" /></a>
          </div>
          <iframe src={mapsEmbed(site.projectAddress, lang)} title={`${p.name}, ${site.projectAddress}`} loading="lazy" />
        </div>
      </section>
      <section className="wrap sec">
        <div className="two"><h2>{t.amTitle}</h2><div className="prose"><p>{t.amText}</p></div></div>
        <ul className="amenities">{t.amenities.map(([img, label]) => <li key={img}><Img name={img} alt="" sizes="(max-width: 700px) 50vw, 33vw" /><span>{label}</span></li>)}</ul>
      </section>
      <section className="wrap sec-b" id="galeri"><Head title={c.detail.gallery} /><Gallery name={p.name} groups={[{ label: t.interior, images: bulvarGallery.interior }, { label: t.exterior, images: bulvarGallery.exterior }]} t={c.detail} /><p className="note">{t.renderNote}</p></section>
      <Catalog t={t} />
      <section className="offer" id="form"><div className="wrap two"><div><h2>{t.offerTitle}</h2><p>{t.offerText}</p></div><ContactForm t={c.contact.form} /></div></section>
    </>
  );
}
