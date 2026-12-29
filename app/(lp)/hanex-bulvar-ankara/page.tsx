import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import Img from "@/components/Img";
import { CallLink, LeadForm, StickyBar, WhatsAppButton } from "@/components/lp/Lead";
import { mapsLink, site } from "@/lib/site";

const title = "Hanex Bulvar | Esenboğa’da 1+1 ve 2+1 Daireler";
const description = "Esenboğa’da 90 dairelik Hanex Bulvar. 1+1, bahçeli 1+1 ve 2+1 daire planlarını oda oda inceleyin, lansman öncesi fiyat listesini isteyin.";
export const metadata: Metadata = {
  metadataBase: new URL(site.url), title, description,
  // Proje sayfasıyla aynı aramada yarışmasın diye yalnızca reklam trafiğine açık.
  robots: { index: false, follow: true },
  openGraph: { title, description, siteName: "Hanex İnşaat", locale: "tr_TR", type: "website", images: [{ url: "/img/og.jpg", width: 1200, height: 630 }] },
};

// Ölçüler proje kataloğundaki kat planlarından (s. 27-29).
const plans = [
  { type: "1+1", img: "plan-1", total: "48,70 m²", note: "Balkon dahil toplam", text: "Projede 70 adet 1+1 daire var.", rooms: [["Salon ve mutfak", "28,00 m²"], ["Oda", "12,00 m²"], ["Banyo", "4,00 m²"], ["Balkon", "4,70 m²"]] },
  { type: "1+1 Bahçeli", img: "plan-1z", total: "86,70 m²", note: "55 m² zemin terası dahil toplam", text: "Zemin katta, bahçe kullanımlı terasıyla.", rooms: [["Salon ve mutfak", "19,00 m²"], ["Oda", "9,00 m²"], ["Banyo", "3,70 m²"], ["Zemin terası", "55,00 m²"]] },
  { type: "2+1", img: "plan-2", total: "63,80 m²", note: "Balkon dahil toplam", text: "Projede yalnızca 20 adet 2+1 daire var.", rooms: [["Salon ve mutfak", "23,00 m²"], ["Oda 1", "11,00 m²"], ["Oda 2", "11,00 m²"], ["Hol ve banyo", "10,00 m²"], ["Balkon", "8,80 m²"]] },
];
const near = [["2 dk", "MAN Fabrikası"], ["5 dk", "Esenboğa Havalimanı"], ["5 dk", "Yıldırım Beyazıt Üniversitesi"], ["40 m", "genişliğinde bulvara cepheli köşe parsel"]];
const shots = ["ic-17", "dis-11", "ic-19", "ic-9", "dis-6", "ic-23"];
const faq = [
  ["Fiyat listesini nasıl alırım?", "İlgilendiğiniz daire tipini seçip WhatsApp’tan yazın ya da bizi arayın. Güncel fiyat ve ödeme bilgisini satış ekibimiz doğrudan paylaşır."],
  ["Metro hattı açık mı?", "Hayır, hat henüz yapım aşamasında. Proje, planlanan Esenboğa metro güzergâhında yer alıyor. Açılış tarihini ilgili kurumlar duyurur."],
  ["Sitede neler var?", "Süs havuzu, kamelyalar, yürüyüş yolu, basketbol sahası, çocuk oyun alanları ve açık otopark bulunuyor."],
  ["Yüz yüze görüşebilir miyiz?", `Evet. Ofisimiz ${site.address} adresinde. Randevu için aramanız ya da yazmanız yeterli.`],
];

export default function Page() {
  return (
    <>
      <header className="lp-top"><img src="/logo.svg" alt="Hanex İnşaat" width={989} height={819} /><CallLink><Icon name="phone" size={18} />{site.phone}</CallLink></header>
      <main>
        <section className="lp-hero">
          <Img name="dis-17" alt="Hanex Bulvar’ın dış cephe çizimi" eager sizes="(max-width: 899px) 100vw, 55vw" />
          <div>
            <h1>Esenboğa’da 1+1 ve 2+1 daireler</h1>
            <p>Hanex Bulvar’ın 90 dairesi için lansman öncesi fiyat listesini isteyin.</p>
            <LeadForm />
          </div>
        </section>

        <section className="lp-near" aria-label="Konum özeti"><dl className="wrap">{near.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl></section>

        <section className="wrap lp-sec">
          <h2>Dairenizi oda oda inceleyin</h2>
          <div className="lp-plans">{plans.map((p) => (
            <article key={p.type}>
              <Img name={p.img} alt={`${p.type} daire kat planı`} sizes="(max-width: 899px) 90vw, 30vw" />
              <h3>{p.type}</h3>
              <p>{p.text}</p>
              <dl>{p.rooms.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}<div className="sum"><dt>{p.note}</dt><dd>{p.total}</dd></div></dl>
              <WhatsAppButton type={p.type} className="btn">{p.type} fiyatını sorun<Icon name="chat" /></WhatsAppButton>
            </article>
          ))}</div>
        </section>

        <section className="lp-shots">
          <div className="wrap"><h2>Işık alan evler, yaşayan bir bahçe</h2></div>
          <ul className="strip" tabIndex={0} aria-label="Proje görselleri">{shots.map((n) => <li key={n}><Img name={n} alt="" sizes="(max-width: 700px) 84vw, 50vw" /></li>)}</ul>
          <p className="wrap note">Görseller proje tanıtımı için hazırlanmış üç boyutlu çizimlerdir.</p>
        </section>

        <section className="lp-trust">
          <div className="wrap">
            <div>
              <h2>Arkasında 300.000 m² tecrübe var</h2>
              <p>Hanex İnşaat’ı yöneten Eneshan Nalbant, bugüne kadar 300.000 m²’nin üzerinde üst yapı projesini hayata geçirdi. Ankara’da tamamladığımız iki konut projesini yerinde görebilirsiniz.</p>
            </div>
            <figure><Img name="kelebek-kapak" alt="Kelebek Apartmanı" sizes="(max-width: 899px) 50vw, 28vw" /><figcaption>Kelebek Apartmanı<span>Hilal Mahallesi, tamamlandı</span></figcaption></figure>
            <figure><Img name="bahar-kapak" alt="Bahar Apartmanı" sizes="(max-width: 899px) 50vw, 28vw" /><figcaption>Bahar Apartmanı<span>Çiğdemtepe Mahallesi, tamamlandı</span></figcaption></figure>
          </div>
        </section>

        <section className="wrap lp-sec lp-faq">
          <h2>Merak edilenler</h2>
          <div>{faq.map(([q, a]) => <details key={q}><summary>{q}<Icon name="plus" /></summary><p>{a}</p></details>)}
            <a className="link" href={mapsLink(site.projectAddress)} target="_blank" rel="noopener">Projeyi haritada açın<Icon name="arrow" /></a></div>
        </section>

        <section className="cta">
          <Img name="dis-2" alt="" />
          <div className="wrap"><h2>Fiyat listesi bir mesaj uzağınızda</h2>
            <div className="actions"><WhatsAppButton className="btn fill">WhatsApp’tan isteyin<Icon name="chat" /></WhatsAppButton><CallLink className="btn light">{site.phone}</CallLink></div>
          </div>
        </section>
      </main>
      <footer className="lp-foot"><div className="wrap"><p>© {new Date().getFullYear()} Hanex İnşaat. Proje adresi: {site.projectAddress}</p><p><Link href="/gizlilik/">Gizlilik ve çerezler</Link><a href="https://www.reneedesignlab.com" target="_blank" rel="noopener">by Renee DesignLab</a></p></div></footer>
      <StickyBar />
    </>
  );
}
