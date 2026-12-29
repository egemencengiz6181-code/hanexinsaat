"use client";
import { useState } from "react";
import type { Content } from "@/lib/content";
import Img from "./Img";

export default function Plans({ plans }: { plans: Content["bulvar"]["plans"] }) {
  const [i, setI] = useState(0);
  const p = plans[i];
  return (
    <div className="plans">
      <div>
        <div className="chips">{plans.map((x, k) => <button type="button" key={x.tab} aria-pressed={k === i} onClick={() => setI(k)}>{x.tab}</button>)}</div>
        <div aria-live="polite"><h3>{p.title}</h3><p className="area">{p.area}</p><p>{p.text}</p></div>
      </div>
      <Img key={p.img} name={p.img} alt={p.title} sizes="(max-width: 900px) 100vw, 55vw" />
    </div>
  );
}
