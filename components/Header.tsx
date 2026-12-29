"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/lib/content";
import { otherLangPath, routes, site, type Lang } from "@/lib/site";
import Icon from "./Icon";
import Img from "./Img";

type P = { slug: string; name: string; status: string; cover: string; place: string };

export default function Header({ lang, nav, projects }: { lang: Lang; nav: Content["nav"]; projects: P[] }) {
  const path = usePathname();
  const r = routes[lang];
  const [solid, setSolid] = useState(false);
  const [mega, setMega] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const bulvar = `${r.projects}hanex-bulvar/`;
  const norm = path.endsWith("/") ? path : path + "/";
  const cur = (h: string) => (norm === h ? ("page" as const) : undefined);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setMega(false); menu.current?.close(); }, [path]);
  useEffect(() => {
    if (!mega) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setMega(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [mega]);

  // Dil değişimi farklı kök düzene geçtiği için tam sayfa yükleme kullanılır.
  const langLink = <a className="lang" href={otherLangPath(path, lang)} hrefLang={lang === "tr" ? "en" : "tr"} aria-label={nav.otherLabel}>{nav.other}</a>;

  return (
    <>
      <header className={`header ${solid || mega ? "solid" : ""}`} onMouseLeave={() => setMega(false)}>
        <nav className="bar" aria-label={nav.menu}>
          <div className="side start">
            <Link href={r.about} aria-current={cur(r.about)}>{nav.about}</Link>
            <button type="button" aria-expanded={mega} aria-controls="mega" onClick={() => setMega(!mega)}>{nav.projects}<Icon name="down" size={16} /></button>
            <Link href={bulvar} aria-current={cur(bulvar)}>{nav.bulvar}</Link>
            <Link href={r.contact} aria-current={cur(r.contact)}>{nav.contact}</Link>
          </div>
          <Link href={r.home} className="brand"><img src="/logo.svg" alt="Hanex İnşaat" width={989} height={819} /></Link>
          <div className="side end">
            <a href={site.tel} aria-label={`${nav.call}: ${site.phone}`}><Icon name="phone" size={17} />{site.phone}</a>
            {langLink}
          </div>
          <button type="button" className="burger" aria-label={nav.menu} onClick={() => menu.current?.showModal()}><Icon name="menu" size={26} /></button>
        </nav>
        <div id="mega" className="mega" hidden={!mega}>
          {projects.map((p) => (
            <Link key={p.slug} href={`${r.projects}${p.slug}/`}>
              <Img name={p.cover} alt="" sizes="300px" />
              <span><b>{p.name}</b><small>{p.status}</small></span>
            </Link>
          ))}
          <Link className="link" href={r.projects}>{nav.projects}<Icon name="arrow" /></Link>
        </div>
      </header>

      <a className="wa" href={site.whatsapp} target="_blank" rel="noopener" aria-label="WhatsApp"><Icon name="chat" size={24} /></a>

      <dialog ref={menu} className="menu" aria-label={nav.menu}>
        <div className="menu-top">{langLink}<button type="button" className="round" aria-label={nav.close} onClick={() => menu.current?.close()}><Icon name="close" /></button></div>
        <nav>
          {[[r.home, nav.home], [r.about, nav.about], [r.projects, nav.projects], [bulvar, nav.bulvar], [r.contact, nav.contact]].map(([h, t]) => (
            <Link key={h} href={h} aria-current={cur(h)} onClick={() => menu.current?.close()}>{t}</Link>
          ))}
        </nav>
        <p><a href={site.tel}>{site.phone}</a><a href={`mailto:${site.email}`}>{site.email}</a></p>
      </dialog>
    </>
  );
}
