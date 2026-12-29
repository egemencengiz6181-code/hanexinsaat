export type Lang = "tr" | "en";

export const site = {
  url: "https://hanexinsaat.com",
  phone: "+90 (533) 761 96 18",
  tel: "tel:+905337619618",
  whatsapp: "https://wa.me/905337619618",
  email: "info@hanexinsaat.com",
  street: "Hilal Mahallesi, Cezayir Caddesi, 707. Sokak 5/1",
  address: "Hilal Mahallesi, Cezayir Caddesi, 707. Sokak 5/1, Ankara",
  projectAddress: "Esenboğa Merkez, 329. Cadde, 06760 Çubuk / Ankara",
  catalog: "/hanex-insaat-katalog.pdf",
  social: [
    ["Instagram", "https://www.instagram.com/hanexinsaat/"],
    ["Facebook", "https://www.facebook.com/profile.php?id=61595022686332"],
    ["X", "https://x.com/hanexinsaat"],
    ["TikTok", "https://www.tiktok.com/@hanexinsaat"],
    ["YouTube", "https://www.youtube.com/@hanexinsaat"],
    ["LinkedIn", "https://www.linkedin.com/company/145252522/"],
  ] as const,
};

export const mapsLink = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const mapsEmbed = (q: string, lang: Lang) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=15&hl=${lang}&output=embed`;

export const routes = {
  tr: { home: "/", about: "/hakkimizda/", projects: "/projelerimiz/", contact: "/iletisim/" },
  en: { home: "/en/", about: "/en/about/", projects: "/en/projects/", contact: "/en/contact/" },
} as const;

/** Aynı sayfanın diğer dildeki adresi. */
export function otherLangPath(path: string, lang: Lang): string {
  const p = path.endsWith("/") ? path : path + "/";
  const from = routes[lang];
  const to = routes[lang === "tr" ? "en" : "tr"];
  if (p.startsWith(from.projects)) return to.projects + p.slice(from.projects.length);
  if (p === from.about) return to.about;
  if (p === from.contact) return to.contact;
  return to.home;
}
