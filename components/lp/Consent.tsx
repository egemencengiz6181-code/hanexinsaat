"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_KEY, loadTags } from "@/lib/track";

const read = () => { try { return localStorage.getItem(CONSENT_KEY); } catch { return null; } };

export default function Consent() {
  const [ask, setAsk] = useState(false);
  useEffect(() => {
    const v = read();
    if (v === "evet") loadTags();
    else if (v !== "hayir") setAsk(true);
  }, []);
  const answer = (v: "evet" | "hayir") => {
    try { localStorage.setItem(CONSENT_KEY, v); } catch { /* gizli sekme */ }
    if (v === "evet") loadTags();
    setAsk(false);
  };
  if (!ask) return null;
  return (
    <aside className="lp-consent" aria-label="Çerez tercihi">
      <p>Reklamlarımızı ölçmek için çerez kullanmak istiyoruz. <Link href="/gizlilik/">Ayrıntılar</Link></p>
      <div><button type="button" onClick={() => answer("hayir")}>Reddet</button><button type="button" onClick={() => answer("evet")}>Kabul et</button></div>
    </aside>
  );
}
