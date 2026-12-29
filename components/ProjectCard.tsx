import Link from "next/link";
import type { Project } from "@/lib/content";
import { routes, type Lang } from "@/lib/site";
import Icon from "./Icon";
import Img from "./Img";

export default function ProjectCard({ p, lang, status }: { p: Project; lang: Lang; status: string }) {
  return (
    <Link className="card" href={`${routes[lang].projects}${p.slug}/`}>
      <span className="card-img"><Img name={p.cover} alt="" sizes="(max-width: 700px) 100vw, 33vw" /></span>
      <span className="card-text"><small>{status}</small><h3>{p.name}</h3><span>{p.place}</span><span>{p.type}</span></span>
      <Icon name="arrow" size={24} />
    </Link>
  );
}
