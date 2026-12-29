import { PageHero } from "@/components/Blocks";
import Img from "@/components/Img";
import { content } from "@/lib/content";
import type { Lang } from "@/lib/site";

export default function About({ lang }: { lang: Lang }) {
  const t = content[lang].about;
  return (
    <>
      <PageHero img="v-2" title={t.title} />
      <section className="wrap sec"><p className="statement">{t.lead}</p></section>
      <section className="wrap story sec-b"><Img name="bulvar-dikey" alt="" sizes="(max-width: 900px) 100vw, 40vw" /><div className="prose">{t.story.map((p) => <p key={p}>{p}</p>)}</div></section>
      {[t.mission, t.vision].map((m, k) => (
        <section key={m.title} className={`creed ${k ? "alt" : ""}`}>
          <Img name={k ? "dis-17" : "v-4"} alt="" sizes="(max-width: 900px) 100vw, 45vw" />
          <div><h2>{m.title}</h2><blockquote>{m.quote}</blockquote><p>{m.body}</p></div>
        </section>
      ))}
    </>
  );
}
