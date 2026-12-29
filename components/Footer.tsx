import Link from "next/link";
import { content } from "@/lib/content";
import { mapsLink, routes, site, type Lang } from "@/lib/site";

export default function Footer({ lang }: { lang: Lang }) {
  const c = content[lang];
  const r = routes[lang];
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <img src="/logo.svg" alt="Hanex İnşaat" width={989} height={819} loading="lazy" />
        <div><h2>{c.footer.pages}</h2><Link href={r.home}>{c.nav.home}</Link><Link href={r.about}>{c.nav.about}</Link><Link href={r.projects}>{c.nav.projects}</Link><Link href={r.contact}>{c.nav.contact}</Link></div>
        <div><h2>{c.footer.projects}</h2>{c.projects.map((p) => <Link key={p.slug} href={`${r.projects}${p.slug}/`}>{p.name}</Link>)}</div>
        <div><h2>{c.footer.social}</h2>{site.social.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noopener">{n}</a>)}</div>
        <div><h2>{c.footer.contact}</h2><a href={site.tel}>{site.phone}</a><a href={`mailto:${site.email}`}>{site.email}</a><a href={mapsLink(site.address)} target="_blank" rel="noopener">{site.address}</a></div>
      </div>
      <div className="wrap legal"><p>© {new Date().getFullYear()} Hanex İnşaat. {c.footer.rights}</p><a href="https://www.reneedesignlab.com" target="_blank" rel="noopener">by Renee DesignLab</a></div>
    </footer>
  );
}
