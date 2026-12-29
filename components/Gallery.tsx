"use client";
import { useRef, useState } from "react";
import type { Content } from "@/lib/content";
import Icon from "./Icon";
import Img from "./Img";

type Group = { label: string; images: string[] };

export default function Gallery({ name, groups, t }: { name: string; groups: Group[]; t: Content["detail"] }) {
  const [g, setG] = useState(0);
  const [all, setAll] = useState(false);
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDialogElement>(null);
  const { images, label } = groups[g];
  const alt = (k: number) => `${name}, ${label.toLocaleLowerCase()} ${k + 1}`;
  const step = (d: number) => setAt((a) => (a + d + images.length) % images.length);
  const shown = all ? images : images.slice(0, 6);

  return (
    <>
      {groups.length > 1 && (
        <div className="chips">{groups.map((x, k) => <button type="button" key={x.label} aria-pressed={k === g} onClick={() => { setG(k); setAll(false); }}>{x.label}</button>)}</div>
      )}
      <div className={`gallery ${images.length < 6 ? "few" : ""}`}>
        {shown.map((n, k) => (
          <button type="button" key={n} aria-label={`${t.open}: ${alt(k)}`} onClick={() => { setAt(k); box.current?.showModal(); }}>
            <Img name={n} alt="" sizes={k === 0 ? "(max-width: 700px) 100vw, 60vw" : "(max-width: 700px) 50vw, 33vw"} />
          </button>
        ))}
      </div>
      {!all && images.length > 6 && <p className="center"><button type="button" className="btn" onClick={() => setAll(true)}>{t.more} ({images.length})<Icon name="plus" /></button></p>}
      <dialog ref={box} className="lightbox" aria-label={t.gallery}
        onClick={(e) => e.target === e.currentTarget && box.current?.close()}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        <Img key={images[at]} name={images[at] ?? images[0]} alt={alt(at)} />
        <div className="lb-ctl">
          <button type="button" className="round" aria-label={t.prev} onClick={() => step(-1)}><Icon name="left" /></button>
          <span>{at + 1} / {images.length}</span>
          <button type="button" className="round" aria-label={t.nextImg} onClick={() => step(1)}><Icon name="arrow" /></button>
          <button type="button" className="round" aria-label={t.close} onClick={() => box.current?.close()}><Icon name="close" /></button>
        </div>
      </dialog>
    </>
  );
}
