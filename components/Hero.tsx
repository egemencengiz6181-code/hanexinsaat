"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Content } from "@/lib/content";
import { routes, type Lang } from "@/lib/site";
import Icon from "./Icon";
import Img from "./Img";

export default function Hero({ lang, t }: { lang: Lang; t: Content["hero"] }) {
  const n = t.slides.length;
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const r = routes[lang];
  const href = (to: string) => (to === "bulvar" ? `${r.projects}hanex-bulvar/` : r[to as "projects" | "about" | "contact"]);

  const go = useCallback((k: number) => { setPrev(i); setI((k + n) % n); }, [i, n]);
  useEffect(() => { setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    videos.current.forEach((v, k) => {
      if (!v) return;
      if (k === i && playing) v.play().catch(() => {});
      else v.pause();
    });
    if (!playing) return;
    const id = setTimeout(() => go(i + 1), 8000);
    return () => clearTimeout(id);
  }, [i, playing, go]);

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Hanex İnşaat">
      {t.slides.map((s, k) => {
        const H = k === 0 ? "h1" : "h2";
        return (
          <div key={s.title} className={`slide ${k === i ? "on" : k === prev ? "was" : ""}`} inert={k !== i} aria-roledescription="slide">
            <Img name={s.img} alt="" eager={k === 0} />
            {"video" in s && s.video ? <video ref={(el) => { videos.current[k] = el; }} src={`/video/${s.video}.mp4`} muted loop playsInline preload="none" aria-hidden="true" /> : null}
            <div className="slide-text">
              <p>{s.sub}</p>
              <H>{s.title}</H>
              <Link className="btn light" href={href(s.to)}>{s.cta}<Icon name="arrow" /></Link>
            </div>
          </div>
        );
      })}
      <div className="hero-ctl">
        <button type="button" onClick={() => go(i - 1)} aria-label={t.prev}><Icon name="left" /></button>
        <div className="dots">{t.slides.map((s, k) => <button type="button" key={s.title} aria-label={`${t.slide} ${k + 1}`} aria-current={k === i} onClick={() => k !== i && go(k)}><i className={k === i && playing ? "run" : ""} /></button>)}</div>
        <button type="button" onClick={() => go(i + 1)} aria-label={t.next}><Icon name="arrow" /></button>
        <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? t.pause : t.play}><Icon name={playing ? "pause" : "play"} /></button>
      </div>
    </section>
  );
}
