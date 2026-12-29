import type { Metadata } from "next";
import Link from "next/link";
import Shell from "@/components/Shell";

export const metadata: Metadata = { title: "Sayfa bulunamadı | Hanex İnşaat" };
export default function NotFound() {
  return <Shell lang="tr"><section className="lost"><div className="wrap"><h1>Sayfa bulunamadı</h1><p>Aradığınız sayfa taşınmış ya da kaldırılmış olabilir.</p><Link className="btn light" href="/">Ana sayfaya dönün</Link></div></section></Shell>;
}
