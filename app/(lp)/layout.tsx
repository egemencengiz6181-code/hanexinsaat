import type { ReactNode } from "react";
import "@/app/globals.css";
import "./lp.css";
import Consent from "@/components/lp/Consent";

/** Reklam sayfaları: üst menü yok, ziyaretçinin tek işi fiyat listesi istemek. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <head>{["hanken-latin", "marcellus-latin"].map((f) => <link key={f} rel="preload" href={`/fonts/${f}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />)}</head>
      <body className="lp">{children}<Consent /></body>
    </html>
  );
}
