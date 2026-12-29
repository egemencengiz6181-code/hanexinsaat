import Link from "next/link";
import type { ReactNode } from "react";
import type { Content, Fact } from "@/lib/content";
import { site } from "@/lib/site";
import Icon from "./Icon";
import Img from "./Img";

export function Facts({ items }: { items: Fact[] }) {
  return <dl className="facts">{items.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl>;
}
export function Head({ title, href, link }: { title: string; href?: string; link?: string }) {
  return <div className="head"><h2>{title}</h2>{href && <Link className="link" href={href}>{link}<Icon name="arrow" /></Link>}</div>;
}
export function Catalog({ t }: { t: Content["bulvar"] }) {
  return (
    <section className="catalog">
      <div className="wrap two">
        <a className="catalog-img" href={site.catalog} target="_blank" tabIndex={-1} aria-hidden="true"><Img name="katalog" alt="" sizes="(max-width: 900px) 90vw, 45vw" /></a>
        <div><h2>{t.catalogTitle}</h2><p>{t.catalogText}</p><a className="btn" href={site.catalog} target="_blank">{t.catalog} (PDF)<Icon name="arrow" /></a></div>
      </div>
    </section>
  );
}
export function PageHero({ img, title, sub, children }: { img: string; title: string; sub?: string; children?: ReactNode }) {
  return <section className="page-hero"><Img name={img} alt="" eager /><div className="wrap">{sub && <p>{sub}</p>}<h1>{title}</h1>{children}</div></section>;
}
