/** Eski sitede de kullanılan ölçüm hesapları. Yalnızca çerez onayından sonra yüklenir. */
export const GTM_ID = "GTM-M6CVQKDC";
export const PIXEL_ID = "1665819408234778";
export const CONSENT_KEY = "hanex-cerez";

type Fbq = ((...a: unknown[]) => void) & { queue?: unknown[]; callMethod?: (...a: unknown[]) => void; push?: unknown; loaded?: boolean; version?: string };
declare global {
  interface Window { dataLayer?: unknown[]; fbq?: Fbq; _fbq?: Fbq }
}

function script(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

export function loadTags() {
  if (window.fbq) return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  script(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
  const f: Fbq = (...a) => { if (f.callMethod) f.callMethod(...a); else f.queue!.push(a); };
  f.queue = []; f.push = f; f.loaded = true; f.version = "2.0";
  window.fbq = window._fbq = f;
  script("https://connect.facebook.net/en_US/fbevents.js");
  f("init", PIXEL_ID);
  f("track", "PageView");
}

/** Dönüşümler: GTM'de `lead_whatsapp` ve `lead_call`, Meta'da `Lead` ve `Contact`. */
export function track(kind: "whatsapp" | "call", detail: string) {
  if (!window.fbq) return;
  window.dataLayer?.push({ event: `lead_${kind}`, daire_tipi: detail });
  window.fbq("track", kind === "whatsapp" ? "Lead" : "Contact", { content_name: "Hanex Bulvar", content_category: detail });
}

/** Mesajın hangi reklamdan geldiği WhatsApp'ta görülsün diye utm bilgisini kısa bir referansa çevirir. */
export function adRef() {
  const q = new URLSearchParams(window.location.search);
  const clean = (k: string) => (q.get(k) ?? "").replace(/[^\p{L}\p{N}_-]/gu, "").slice(0, 40);
  const src = clean("utm_source") || (q.has("gclid") ? "google" : q.has("fbclid") ? "meta" : "");
  return [src, clean("utm_campaign")].filter(Boolean).join(" / ");
}
