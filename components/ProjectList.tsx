"use client";
import { useState } from "react";
import type { Content } from "@/lib/content";
import type { Lang } from "@/lib/site";
import ProjectCard from "./ProjectCard";

export default function ProjectList({ lang, projects, t, status }: { lang: Lang; projects: Content["projects"]; t: Content["projectsPage"]; status: Content["status"] }) {
  const [f, setF] = useState<"all" | "ongoing" | "completed">("all");
  return (
    <>
      <div className="chips">{(["all", "ongoing", "completed"] as const).map((k) => <button type="button" key={k} aria-pressed={f === k} onClick={() => setF(k)}>{t[k]}</button>)}</div>
      <div className="cards">{projects.filter((p) => f === "all" || p.status === f).map((p) => <ProjectCard key={p.slug} p={p} lang={lang} status={status[p.status]} />)}</div>
    </>
  );
}
