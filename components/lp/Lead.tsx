"use client";
import { useEffect, useState, type ReactNode } from "react";
import Icon from "@/components/Icon";
import { site } from "@/lib/site";
import { adRef, track } from "@/lib/track";

const types = ["1+1", "1+1 Bahçeli", "2+1", "Kararsızım"];

function openWhatsApp(type: string, name = "") {
  const ref = adRef();
  const what = type === "Kararsızım" || !type ? "Hanex Bulvar" : `Hanex Bulvar ${type} daireler`;
  const text = [`Merhaba, ${what} için fiyat listesi almak istiyorum.`, name && `Adım: ${name}`, ref && `Ref: ${ref}`].filter(Boolean).join("\n");
  track("whatsapp", type || "genel");
  window.open(`${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
}

export function LeadForm() {
  const [type, setType] = useState("1+1");
  return (
    <form className="lp-form" id="fiyat" onSubmit={(e) => { e.preventDefault(); openWhatsApp(type, String(new FormData(e.currentTarget).get("name") ?? "").trim().slice(0, 80)); }}>
      <fieldset>
        <legend>Hangi daireyle ilgileniyorsunuz?</legend>
        <div className="lp-types">{types.map((t) => <label key={t}><input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} /><span>{t}</span></label>)}</div>
      </fieldset>
      <label className="lp-name">Adınız<input name="name" autoComplete="name" required maxLength={80} /></label>
      <button className="btn fill">Fiyat listesini isteyin<Icon name="chat" /></button>
      <p>Mesajınız WhatsApp’ta hazır açılır, göndermeniz yeterli.</p>
    </form>
  );
}

export function WhatsAppButton({ type = "", className, children }: { type?: string; className: string; children: ReactNode }) {
  return <button type="button" className={className} onClick={() => openWhatsApp(type)}>{children}</button>;
}
export function CallLink({ className, children, label }: { className?: string; children: ReactNode; label?: string }) {
  return <a className={className} href={site.tel} aria-label={label} onClick={() => track("call", "telefon")}>{children}</a>;
}
/** Mobilde form ekrandan çıkınca beliren arama ve WhatsApp çubuğu. */
export function StickyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const form = document.getElementById("fiyat");
    if (!form) return;
    const o = new IntersectionObserver(([e]) => setShow(!e.isIntersecting));
    o.observe(form);
    return () => o.disconnect();
  }, []);
  return <div className="lp-bar" hidden={!show}><CallLink className="btn light">Arayın<Icon name="phone" /></CallLink><WhatsAppButton className="btn fill">Fiyat isteyin<Icon name="chat" /></WhatsAppButton></div>;
}
