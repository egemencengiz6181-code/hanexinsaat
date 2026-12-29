import Contact from "@/views/Contact";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("en", "contact");
export default function Page() {
  return <Contact lang="en" />;
}
