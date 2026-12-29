import type { ReactNode } from "react";
import "@/app/globals.css";
import { content } from "@/lib/content";
import { site, type Lang } from "@/lib/site";
import Footer from "./Footer";
import Header from "./Header";

export default function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const ld = { "@context": "https://schema.org", "@type": "GeneralContractor", name: "Hanex İnşaat", url: site.url, logo: `${site.url}/logo.svg`, image: `${site.url}/img/og.jpg`, telephone: site.tel.replace("tel:", ""), email: site.email, address: { "@type": "PostalAddress", streetAddress: site.street, addressLocality: "Ankara", addressCountry: "TR" }, sameAs: site.social.map(([, u]) => u) };
  return (
    <html lang={lang}>
      <head>{["hanken-latin", "marcellus-latin"].map((f) => <link key={f} rel="preload" href={`/fonts/${f}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />)}</head>
      <body>
        <a className="skip" href="#main">{content[lang].nav.skip}</a>
        <Header lang={lang} nav={content[lang].nav} projects={content[lang].projects.map(({ slug, name, status, cover, place }) => ({ slug, name, cover, place, status: content[lang].status[status] }))} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
