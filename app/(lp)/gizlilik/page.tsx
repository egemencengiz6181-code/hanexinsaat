import type { Metadata } from "next";
import Link from "next/link";
import ConsentReset from "@/components/lp/ConsentReset";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Gizlilik ve çerezler | Hanex İnşaat", robots: { index: false, follow: true } };
export default function Page() {
  return (
    <main className="wrap lp-legal">
      <Link href="/hanex-bulvar-ankara/"><img src="/logo.svg" alt="Hanex Bulvar sayfasına dönün" width={989} height={819} /></Link>
      <h1>Gizlilik ve çerezler</h1>
      <h2>Formda yazdıklarınız</h2>
      <p>Hanex Bulvar sayfasındaki form, adınızı ve seçtiğiniz daire tipini bu sitede kaydetmez. Bilgiler telefonunuzdaki ya da bilgisayarınızdaki WhatsApp’ta hazır bir mesaja yazılır ve yalnızca siz gönderirseniz bize ulaşır. Reklamdan geldiyseniz mesaja reklamın adı da eklenir; göndermeden önce silebilirsiniz.</p>
      <p>Gönderdiğiniz mesajı ve telefon numaranızı Hanex İnşaat, size fiyat ve randevu bilgisi vermek için kullanır.</p>
      <h2>Çerezler</h2>
      <p>Kabul ederseniz reklamlarımızın sonucunu ölçmek için Google Etiket Yöneticisi ve Meta Pixel yüklenir. Bu hizmetler çerez kullanır ve ziyaret bilgisini yurt dışındaki sunucularına aktarabilir. Reddederseniz ikisi de yüklenmez, sayfa aynı şekilde çalışır.</p>
      <ConsentReset />
      <h2>Haklarınız</h2>
      <p>6698 sayılı Kanun’un 11. maddesi kapsamında verilerinize erişmek, düzeltilmesini ya da silinmesini istemek için bize yazabilirsiniz: <a href={`mailto:${site.email}`}>{site.email}</a></p>
      <address>Hanex İnşaat, {site.address}</address>
    </main>
  );
}
