import Bulvar from "@/views/Bulvar";
import ProjectDetail from "@/views/ProjectDetail";
import { slugs, type Slug } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => slugs.map((slug) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => pageMeta("tr", "projects", (await params).slug as Slug);

export default async function Page({ params }: Props) {
  const slug = (await params).slug as Slug;
  return slug === "hanex-bulvar" ? <Bulvar lang="tr" /> : <ProjectDetail lang="tr" slug={slug} />;
}
