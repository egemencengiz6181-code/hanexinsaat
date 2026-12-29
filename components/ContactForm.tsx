"use client";
import { site } from "@/lib/site";
import type { Content } from "@/lib/content";
import Icon from "./Icon";

/** Sunucu gerektirmez: mesajı WhatsApp'ta ya da e-posta uygulamasında hazır açar. */
export default function ContactForm({ t }: { t: Content["contact"]["form"] }) {
  return (
    <form className="form" onSubmit={(e) => {
      e.preventDefault();
      const d = new FormData(e.currentTarget);
      const v = (k: string) => String(d.get(k) ?? "").trim();
      const lines = [t.hello, "", `${t.name}: ${v("name")}`, `${t.phone}: ${v("phone")}`, ...(v("mail") ? [`E-mail: ${v("mail")}`] : []), `${t.subject}: ${v("subject")}`, "", v("message")].join("\n").trim();
      const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value;
      if (via === "email") window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${v("subject")} | ${v("name")}`)}&body=${encodeURIComponent(lines)}`;
      else window.open(`${site.whatsapp}?text=${encodeURIComponent(lines)}`, "_blank", "noopener");
    }}>
      <label>{t.name}<input name="name" autoComplete="name" required /></label>
      <label>{t.phone}<input name="phone" type="tel" autoComplete="tel" required /></label>
      <label>{t.mail}<input name="mail" type="email" autoComplete="email" /></label>
      <label>{t.subject}<select name="subject">{t.subjects.map((s) => <option key={s}>{s}</option>)}</select></label>
      <label className="full">{t.message}<textarea name="message" rows={4} /></label>
      <div className="full actions">
        <button className="btn fill" value="whatsapp">{t.wa}<Icon name="chat" /></button>
        <button className="btn" value="email">{t.em}<Icon name="arrow" /></button>
      </div>
      <p className="full note">{t.note}</p>
    </form>
  );
}
