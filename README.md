# Hanex İnşaat web sitesi

Next.js (React) ile yazılmış, statik çıktı veren Türkçe ve İngilizce site.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # yayına hazır dosyalar: out/

- Metinler ve projeler: `lib/content.ts`
- Telefon, adres, sosyal medya: `lib/site.ts`
- Renk, yazı tipi ve tasarım: `app/globals.css`
- Görseller: `public/img` (boyutları `lib/images.json` içinde), videolar: `public/video`

`out/` klasörünün içeriği herhangi bir hostinge yüklenebilir.

Vercel projesi GitHub deposuna bağlıdır: `main` dalına gönderilen her değişiklik otomatik yayına alınır.
