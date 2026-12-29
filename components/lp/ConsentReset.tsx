"use client";
import { CONSENT_KEY } from "@/lib/track";

export default function ConsentReset() {
  return <button type="button" className="btn" onClick={() => { try { localStorage.removeItem(CONSENT_KEY); } catch { /* gizli sekme */ } window.location.reload(); }}>Çerez tercihimi değiştir</button>;
}
