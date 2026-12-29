import Projects from "@/views/Projects";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("tr", "projects");
export default function Page() {
  return <Projects lang="tr" />;
}
