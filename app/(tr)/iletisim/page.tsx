import Contact from "@/views/Contact";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("tr", "contact");
export default function Page() {
  return <Contact lang="tr" />;
}
