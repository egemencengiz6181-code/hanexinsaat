import type { Lang } from "./site";

export type Slug = "hanex-bulvar" | "kelebek-apartmani" | "bahar-apartmani";
export type Fact = { value: string; label: string };
export type Project = {
  slug: Slug; name: string; status: "ongoing" | "completed"; place: string; type: string;
  cover: string; hero: string; title: string; body: string[]; facts: Fact[]; gallery: string[];
};

const interior = [17, 24, 23, 20, 19, 14, 15, 18, 16, 13, 9, 12, 11, 10, 3, 5, 1, 2, 4, 6, 8, 7, 22, 21].map((n) => `ic-${n}`);
const exterior = [18, 2, 17, 7, 1, 3, 5, 9, 11, 14, 15, 12, 10, 6, 16].map((n) => `dis-${n}`);
export const bulvarGallery = { exterior, interior };
const shots = (p: string) => ["havadan", "cephe", "sokak", "kapak"].map((k) => `${p}-${k}`);

const tr = {
  meta: {
    home: ["Hanex İnşaat | Merkezinde Hayat Var", "HANEX İnşaat; estetiği fonksiyonellikle, lüksü zamansız mimariyle buluşturan prestijli ve kalıcı yaşam alanları inşa eder."],
    about: ["Hakkımızda | Hanex İnşaat", "Hanex İnşaat'ın hikâyesi, misyonu ve vizyonu."],
    projects: ["Projelerimiz | Hanex İnşaat", "Hanex İnşaat'ın devam eden ve tamamlanan konut projeleri."],
    contact: ["İletişim | Hanex İnşaat", "Hanex İnşaat telefon, WhatsApp, e-posta ve ofis adresi."],
  },
  nav: { home: "Ana Sayfa", about: "Hakkımızda", projects: "Projelerimiz", bulvar: "Hanex Bulvar", contact: "İletişim", menu: "Menü", close: "Kapat", skip: "İçeriğe atla", call: "Telefonla arayın", other: "EN", otherLabel: "English" },
  hero: {
    slides: [
      { img: "ic-23", title: "Merkezinde Hayat Var", sub: "Hanex İnşaat", cta: "Projeleri İnceleyin", to: "projects" },
      { img: "dis-18", title: "Hanex Bulvar", sub: "Ekseninde güven, özünde yaşam", cta: "Projeyi Keşfedin", to: "bulvar" },
      { video: 2, img: "v-2", title: "Yaşamın Ekseni, Geleceğin İmzası", sub: "Hanex İnşaat", cta: "Bizi Tanıyın", to: "about" },
      { video: 4, img: "v-4", title: "Sağlam Eksen, Kalıcı Prestij", sub: "Hanex İnşaat", cta: "İletişime Geçin", to: "contact" },
    ],
    prev: "Önceki", next: "Sonraki", pause: "Durdur", play: "Oynat", slide: "Slayt",
  },
  home: {
    intro: "Estetiği fonksiyonellikle, lüksü zamansız mimariyle buluşturarak sadece yapılar değil, modern yaşamın geleceğini şekillendiren prestijli ve kalıcı yaşam alanları inşa ederiz.",
    introLink: "Hakkımızda",
    interiorTitle: "Hanex Bulvar’ın içinden", interiorLink: "Galeriyi inceleyin",
    stats: [
      { value: "90", label: "Toplam daire" },
      { value: "70", label: "1+1 daire, 50 m² net" },
      { value: "20", label: "2+1 daire, 63 m² net" },
      { value: "40 m", label: "Bulvara cepheli köşe parsel" },
      { value: "5 dk", label: "Esenboğa Havalimanı" },
    ],
    featureTitle: "Esenboğa’nın gelişen aksında",
    featureCta: "Hanex Bulvar", projectsTitle: "Projelerimiz", all: "Tümünü inceleyin",
    record: { value: "300.000 m²", text: "Eneshan Nalbant’ın bugüne kadar başarıyla hayata geçirdiği üst yapı projeleri 300.000 m² ’nin üzerinde. Bu köklü vizyon, bugün HANEX İnşaat çatısı altında." },
    recordCta: "Hikâyemizi okuyun",
    contactTitle: "Ekseninde prestij yükselir", contactText: "Projelerimiz hakkında bilgi almak ve ofis randevusu oluşturmak için bize ulaşın.",
  },
  about: {
    title: "Hakkımızda",
    lead: "Yılların getirdiği köklü vizyon, üst düzey mühendislik disiplini ve sektörel güç; bugün HANEX İnşaat çatısı altında çok daha dinamik ve seçkin bir kimliğe dönüştü.",
    story: [
      "2020 yılında gayrimenkul ve inşaat sektörüne güçlü bir adım atan, Han Grup ve Han Yatırım bünyesinde CEO ve Yönetim Kurulu Başkanlığı gibi üst düzey liderlik görevleriyle sektöre yön veren Eneshan Nalbant; bugüne kadar 300.000 m² ’nin üzerinde üst yapı projesini başarıyla hayata geçirdi.",
      "HANEX İnşaat; estetiği fonksiyonellikle, lüksü zamansız mimariyle buluşturarak sadece yapılar değil, modern yaşamın geleceğini şekillendiren prestijli ve kalıcı yaşam alanları inşa eder. Güçlü finansal yapısı, yenilikçi tasarım anlayışı ve kusursuz işçilik ilkesiyle HANEX, geleceğin simge projelerine imzasını atmaya devam ediyor.",
    ],
    mission: { title: "Misyonumuz", quote: "Kusursuz mühendislik disiplinini zamansız estetikle buluşturarak; güvenli, prestijli ve yüksek konfor standartlarına sahip seçkin yaşam ve iş alanları üretmek.", body: "300.000 m² ’yi aşan sektörel tecrübemiz ve güçlü sermaye yapımızla, her projemizde en üst düzey malzeme kalitesini ve modern mimariyi temel alırız. Yatırımcılarımıza ve kullanıcılarımıza yalnızca bir yapı değil; her detayı incelikle tasarlanmış, yüksek yaşam kalitesi ve kalıcı değer sunan sürdürülebilir alanlar kazandırırız." },
    vision: { title: "Vizyonumuz", quote: "Modern mimarinin sınırlarını yeniden tanımlayan ikonik projelerle, gayrimenkul ve inşaat sektöründe ulusal ve uluslararası ölçekte güvenin ve seçkinliğin referans markası olmak.", body: "İnovatif yaklaşımlarımız, çevreye duyarlı sürdürülebilir çözümlerimiz ve geleceği bugünden tasarlayan mimari anlayışımızla; sadece bugünün beklentilerini karşılayan değil, yarının şehirlerine değer ve karakter katan simge projelere imza atmaktır." },
  },
  projectsPage: { title: "Projelerimiz", all: "Tümü", ongoing: "Devam eden", completed: "Tamamlanan" },
  status: { ongoing: "Devam eden proje", completed: "Tamamlanan proje" },
  detail: { about: "Proje hakkında", gallery: "Galeri", next: "Diğer projeler", open: "Görseli büyüt", close: "Kapat", prev: "Önceki", nextImg: "Sonraki", more: "Tüm görselleri göster" },
  bulvar: {
    tagline: "Merkezinde Hayat Var",
    info: "Bilgi Alın", catalog: "Kataloğu İnceleyin", catalogTitle: "Kataloğumuzu inceleyin", catalogText: "Hanex Bulvar’ın mimarisi, kat planları ve sosyal alanları tek bir katalogda.",
    plansTitle: "Kat planları", plansLead: "Toplam 90 daire",
    plans: [
      { img: "plan-1", tab: "1+1", title: "1+1 Daire", area: "50 m² net", text: "Normal katlarda 50 m² net alana sahip 1+1 daireler. Projede toplam 70 adet 1+1 daire yer alıyor." },
      { img: "plan-1z", tab: "1+1 Bahçeli", title: "1+1 Bahçeli Daire", area: "50 m² net", text: "Zemin kattaki 1+1 dairelerde 45 ve 55 m² büyüklüğünde bahçe kullanımlı zemin terasları bulunuyor." },
      { img: "plan-2", tab: "2+1", title: "2+1 Daire", area: "63 m² net", text: "Normal katlarda 63 m² net alana sahip 20 adet 2+1 daire." },
    ],
    locTitle: "Yaşam ve yatırım için stratejik bir adres",
    locText: "40 metrelik bulvara cepheli köşe parselde, metro hattı üzerinde yer alan proje; Otonomi ve Kan Plazma Tesisi’ne yakın konumuyla yaşam ve yatırım için stratejik bir adres sunuyor.",
    distances: [["MAN Fabrikası", "2 dakika"], ["Esenboğa Havalimanı", "5 dakika"], ["Yıldırım Beyazıt Üniversitesi", "5 dakika"], ["Metro hattı", "Proje hattın üzerinde"], ["Otonomi", "Yakın konumda"], ["Kan Plazma Tesisi", "Yakın konumda"]],
    map: "Haritada açın",
    amTitle: "Günlük yaşama keyifli alanlar",
    amText: "Çocuk oyun alanları, basketbol sahası, yürüyüş yolu, kamelyalar ve süs havuzu günlük yaşama keyifli alanlar katarken açık otopark da konforu tamamlıyor.",
    amenities: [["dis-11", "Süs havuzu"], ["dis-16", "Basketbol sahası"], ["dis-10", "Yürüyüş yolları"], ["dis-12", "Çocuk oyun alanları"], ["dis-7", "Kamelyalar"], ["dis-9", "Açık otopark"]],
    exterior: "Dış mekân", interior: "İç mekân", renderNote: "Görseller proje tanıtımı için hazırlanmış üç boyutlu çizimlerdir.",
    offerTitle: "Lansman öncesi ayrıcalıklı fiyatlar", offerText: "Yüksek prim potansiyeli ve lansman öncesi ayrıcalıklı fiyatlarıyla Hanex Bulvar, sizi kazancın tam ekseninde yerinizi almaya davet ediyor. Fiyat listesi ve ofis randevusu için bize yazın.",
  },
  contact: {
    title: "İletişim", lead: "Projelerimiz, fiyat listesi ve ofis randevusu için bize ulaşın.",
    phone: "Telefon", email: "E-posta", office: "Ofis", social: "Sosyal medya", directions: "Yol tarifi alın", mapTitle: "Hanex İnşaat ofis konumu",
    form: { title: "Bize ulaşın", name: "Ad Soyad", phone: "Telefon", mail: "E-posta (isteğe bağlı)", subject: "Konu", subjects: ["Hanex Bulvar", "Genel bilgi", "İş birliği"], message: "Mesajınız", wa: "WhatsApp ile gönder", em: "E-posta ile gönder", note: "Mesajınız, seçtiğiniz uygulamada gönderilmeye hazır olarak açılır.", hello: "Merhaba, web sitenizden yazıyorum." },
  },
  footer: { pages: "Sayfalar", projects: "Projeler", contact: "İletişim", social: "Sosyal medya", rights: "Tüm hakları saklıdır." },
  projects: [
    { slug: "hanex-bulvar", name: "Hanex Bulvar", status: "ongoing", place: "Esenboğa, Ankara", type: "90 daire, 1+1 ve 2+1", cover: "bulvar-dikey", hero: "dis-2", title: "Esenboğa’nın gelişen aksında",
      body: ["Esenboğa’nın gelişen aksında konumlanan Hanex Bulvar, çağdaş mimarisi ve sosyal yaşam alanlarıyla şehrin dinamizmini konforlu bir yaşamla buluşturuyor.", "Toplam 90 daireden oluşan Hanex Bulvar’da, 50 m² net alana sahip 70 adet 1+1 ve 63 m² net alana sahip 20 adet 2+1 daire yer alıyor. Zemin kattaki 1+1 dairelerde bulunan 45 ve 55 m² büyüklüğündeki bahçe kullanımlı zemin terasları, yaşam alanlarını açık havaya taşıyor. Ferah tavan yüksekliği ise iç mekânlara hacim kazandırıyor."],
      facts: [{ value: "90", label: "Daire" }, { value: "50 m²", label: "1+1 net alan" }, { value: "63 m²", label: "2+1 net alan" }, { value: "40 m", label: "Bulvar cephesi, köşe parsel" }], gallery: exterior },
    { slug: "kelebek-apartmani", name: "Kelebek Apartmanı", status: "completed", place: "Hilal Mahallesi, Ankara", type: "4+1 konut", cover: "kelebek-kapak", hero: "kelebek-havadan", title: "Hilal Mahallesi’nde tamamlanan konut projesi",
      body: ["Kelebek Apartmanı, Hanex İnşaat’ın Hilal Mahallesi 688. Sokak’ta tamamladığı konut projesidir.", "Yapının her katında 4+1 planlı 3 daire yer alır. Proje, kapalı otoparkıyla sakinlerine güvenli ve konforlu bir park alanı sunar."],
      facts: [{ value: "4+1", label: "Daire tipi" }, { value: "3 daire", label: "Her katta" }, { value: "Kapalı", label: "Otopark" }, { value: "688. Sokak", label: "Hilal Mahallesi" }], gallery: shots("kelebek") },
    { slug: "bahar-apartmani", name: "Bahar Apartmanı", status: "completed", place: "Çiğdemtepe Mahallesi, Ankara", type: "9 katlı konut", cover: "bahar-kapak", hero: "bahar-sokak", title: "Çiğdemtepe Mahallesi’nde tamamlanan konut projesi",
      body: ["Bahar Apartmanı, Hanex İnşaat’ın Çiğdemtepe Mahallesi’nde tamamladığı 9 katlı konut projesidir.", "Yapının her katında 4 daire yer alır. Proje, sakinlerinin kullanımına sunulan açık otoparka sahiptir."],
      facts: [{ value: "9 kat", label: "Yapı" }, { value: "4 daire", label: "Her katta" }, { value: "Açık", label: "Otopark" }, { value: "Çiğdemtepe", label: "Mahallesi" }], gallery: shots("bahar") },
  ] as Project[],
};

export type Content = typeof tr;

const en: Content = {
  meta: {
    home: ["Hanex Construction | Life at Its Centre", "Hanex builds prestigious, lasting living spaces that bring together aesthetics and function, luxury and timeless architecture."],
    about: ["About | Hanex Construction", "The story, mission and vision of Hanex Construction."],
    projects: ["Projects | Hanex Construction", "Ongoing and completed residential projects by Hanex Construction."],
    contact: ["Contact | Hanex Construction", "Phone, WhatsApp, email and office address of Hanex Construction."],
  },
  nav: { home: "Home", about: "About", projects: "Projects", bulvar: "Hanex Bulvar", contact: "Contact", menu: "Menu", close: "Close", skip: "Skip to content", call: "Call us", other: "TR", otherLabel: "Türkçe" },
  hero: {
    slides: [
      { img: "ic-23", title: "Life at Its Centre", sub: "Hanex Construction", cta: "View projects", to: "projects" },
      { img: "dis-18", title: "Hanex Bulvar", sub: "Trust on its axis, life at its core", cta: "Discover the project", to: "bulvar" },
      { video: 2, img: "v-2", title: "The Axis of Life, the Mark of the Future", sub: "Hanex Construction", cta: "About us", to: "about" },
      { video: 4, img: "v-4", title: "Solid Axis, Lasting Prestige", sub: "Hanex Construction", cta: "Get in touch", to: "contact" },
    ],
    prev: "Previous", next: "Next", pause: "Pause", play: "Play", slide: "Slide",
  },
  home: {
    intro: "Bringing together aesthetics and function, luxury and timeless architecture, we build more than structures: prestigious, lasting living spaces that shape the future of modern life.",
    introLink: "About us",
    interiorTitle: "Inside Hanex Bulvar", interiorLink: "View the gallery",
    stats: [
      { value: "90", label: "Apartments in total" },
      { value: "70", label: "1+1 apartments, 50 m² net" },
      { value: "20", label: "2+1 apartments, 63 m² net" },
      { value: "40 m", label: "Wide boulevard, corner plot" },
      { value: "5 min", label: "To Esenboğa Airport" },
    ],
    featureTitle: "On Esenboğa’s growing corridor",
    featureCta: "Hanex Bulvar", projectsTitle: "Projects", all: "View all",
    record: { value: "300,000 m²", text: "Eneshan Nalbant has successfully delivered more than 300,000 m² of building projects to date. That deep-rooted vision now continues under the Hanex name." },
    recordCta: "Read our story",
    contactTitle: "Prestige rises on its axis", contactText: "Get in touch for information about our projects or to arrange an office appointment.",
  },
  about: {
    title: "About",
    lead: "Years of vision, rigorous engineering discipline and industry strength have now become a more dynamic and distinguished identity under the Hanex name.",
    story: [
      "Eneshan Nalbant made a strong entry into real estate and construction in 2020 and has helped steer the sector through senior leadership roles, including CEO and Chairman of the Board at Han Grup and Han Yatırım, successfully delivering more than 300,000 m² of building projects to date.",
      "Hanex brings together aesthetics and function, luxury and timeless architecture to build more than structures: prestigious, lasting living spaces that shape the future of modern life. With its strong financial structure, innovative design approach and commitment to flawless workmanship, Hanex continues to put its signature on the landmark projects of the future.",
    ],
    mission: { title: "Our mission", quote: "To create distinguished living and working spaces that are safe, prestigious and highly comfortable, by uniting flawless engineering discipline with timeless aesthetics.", body: "With sector experience exceeding 300,000 m² and a strong capital structure, we base every project on the highest material quality and modern architecture. We offer our investors and residents more than a building: sustainable spaces designed with care in every detail, delivering a high quality of life and lasting value." },
    vision: { title: "Our vision", quote: "To be the reference brand for trust and distinction in real estate and construction, nationally and internationally, with iconic projects that redefine the limits of modern architecture.", body: "With our innovative approach, environmentally conscious solutions and an architectural outlook that designs the future today, we aim to create landmark projects that not only meet today’s expectations but add value and character to the cities of tomorrow." },
  },
  projectsPage: { title: "Projects", all: "All", ongoing: "Ongoing", completed: "Completed" },
  status: { ongoing: "Ongoing project", completed: "Completed project" },
  detail: { about: "About the project", gallery: "Gallery", next: "Other projects", open: "Enlarge image", close: "Close", prev: "Previous", nextImg: "Next", more: "Show all images" },
  bulvar: {
    tagline: "Life at Its Centre",
    info: "Request information", catalog: "View the catalogue", catalogTitle: "Browse our catalogue", catalogText: "The architecture, floor plans and social spaces of Hanex Bulvar in one catalogue.",
    plansTitle: "Floor plans", plansLead: "90 apartments in total",
    plans: [
      { img: "plan-1", tab: "1+1", title: "1+1 apartment", area: "50 m² net", text: "One-bedroom apartments with 50 m² of net area on the upper floors. The project has 70 one-bedroom apartments in total." },
      { img: "plan-1z", tab: "1+1 garden", title: "1+1 garden apartment", area: "50 m² net", text: "Ground-floor one-bedroom apartments have garden terraces of 45 and 55 m²." },
      { img: "plan-2", tab: "2+1", title: "2+1 apartment", area: "63 m² net", text: "20 two-bedroom apartments with 63 m² of net area on the upper floors." },
    ],
    locTitle: "A strategic address for living and investing",
    locText: "Set on a corner plot facing a 40-metre-wide boulevard and on the metro line, the project offers a strategic address close to Otonomi and the Blood Plasma Facility.",
    distances: [["MAN Factory", "2 minutes"], ["Esenboğa Airport", "5 minutes"], ["Yıldırım Beyazıt University", "5 minutes"], ["Metro line", "Directly on the line"], ["Otonomi", "Nearby"], ["Blood Plasma Facility", "Nearby"]],
    map: "Open in Maps",
    amTitle: "Enjoyable spaces for everyday life",
    amText: "Playgrounds, a basketball court, a walking path, gazebos and an ornamental pool bring enjoyable spaces to everyday life, while open parking completes the comfort.",
    amenities: [["dis-11", "Ornamental pool"], ["dis-16", "Basketball court"], ["dis-10", "Walking paths"], ["dis-12", "Playgrounds"], ["dis-7", "Gazebos"], ["dis-9", "Open parking"]],
    exterior: "Exterior", interior: "Interior", renderNote: "Images are three-dimensional renderings prepared to present the project.",
    offerTitle: "Exclusive pre-launch prices", offerText: "With strong appreciation potential and exclusive pre-launch prices, Hanex Bulvar invites you to take your place. Write to us for the price list or an office appointment.",
  },
  contact: {
    title: "Contact", lead: "Get in touch about our projects, the price list or an office appointment.",
    phone: "Phone", email: "Email", office: "Office", social: "Social media", directions: "Get directions", mapTitle: "Hanex office location",
    form: { title: "Write to us", name: "Full name", phone: "Phone", mail: "Email (optional)", subject: "Subject", subjects: ["Hanex Bulvar", "General enquiry", "Partnership"], message: "Your message", wa: "Send via WhatsApp", em: "Send via email", note: "Your message opens in the app you choose, ready to send.", hello: "Hello, I am writing from your website." },
  },
  footer: { pages: "Pages", projects: "Projects", contact: "Contact", social: "Social media", rights: "All rights reserved." },
  projects: tr.projects.map((p): Project => {
    const t: Record<Slug, Partial<Project>> = {
      "hanex-bulvar": { type: "90 apartments, 1+1 and 2+1", title: "On Esenboğa’s growing corridor",
        body: ["Located on Esenboğa’s growing corridor, Hanex Bulvar combines the energy of the city with comfortable living through its contemporary architecture and social spaces.", "Hanex Bulvar has 90 apartments: 70 one-bedroom homes with 50 m² of net area and 20 two-bedroom homes with 63 m². Garden terraces of 45 and 55 m² extend the ground-floor one-bedroom apartments outdoors, and generous ceiling heights give the interiors a sense of volume."],
        facts: [{ value: "90", label: "Apartments" }, { value: "50 m²", label: "1+1 net area" }, { value: "63 m²", label: "2+1 net area" }, { value: "40 m", label: "Boulevard front, corner plot" }] },
      "kelebek-apartmani": { place: "Hilal, Ankara", type: "4+1 residences", title: "A completed residential project in Hilal",
        body: ["Kelebek Apartmanı is a residential project completed by Hanex on 688. Sokak in the Hilal neighbourhood.", "Each floor has three 4+1 apartments. An indoor car park gives residents a safe and comfortable place to park."],
        facts: [{ value: "4+1", label: "Apartment type" }, { value: "3", label: "Apartments per floor" }, { value: "Indoor", label: "Parking" }, { value: "688. Sokak", label: "Hilal" }] },
      "bahar-apartmani": { place: "Çiğdemtepe, Ankara", type: "9-storey residence", title: "A completed residential project in Çiğdemtepe",
        body: ["Bahar Apartmanı is a nine-storey residential project completed by Hanex in the Çiğdemtepe neighbourhood.", "Each floor has four apartments, and the project has an open car park for residents."],
        facts: [{ value: "9", label: "Storeys" }, { value: "4", label: "Apartments per floor" }, { value: "Open", label: "Parking" }, { value: "Çiğdemtepe", label: "Neighbourhood" }] },
    };
    return { ...p, ...t[p.slug] };
  }),
};

export const content: Record<Lang, Content> = { tr, en };
export const slugs: Slug[] = ["hanex-bulvar", "kelebek-apartmani", "bahar-apartmani"];
