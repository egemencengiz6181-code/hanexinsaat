import About from "@/views/About";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("tr", "about");
export default function Page() {
  return <About lang="tr" />;
}
