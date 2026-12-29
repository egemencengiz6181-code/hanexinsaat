import { PageHero } from "@/components/Blocks";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import { content } from "@/lib/content";
import { mapsEmbed, mapsLink, site, type Lang } from "@/lib/site";

export default function Contact({ lang }: { lang: Lang }) {
  const t = content[lang].contact;
  return (
    <>
      <PageHero img="dis-18" title={t.title} />
      <section className="wrap sec two contact">
        <div>
          <p className="lead">{t.lead}</p>
          <dl>
            <div><dt>{t.phone}</dt><dd><a href={site.tel}>{site.phone}</a></dd></div>
            <div><dt>{t.email}</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt>{t.office}</dt><dd>{site.address}<a className="link" href={mapsLink(site.address)} target="_blank" rel="noopener">{t.directions}<Icon name="arrow" /></a></dd></div>
          </dl>
        </div>
        <div><h2>{t.form.title}</h2><ContactForm t={t.form} /></div>
      </section>
      <iframe className="map" src={mapsEmbed(site.address, lang)} title={t.mapTitle} loading="lazy" />
    </>
  );
}
