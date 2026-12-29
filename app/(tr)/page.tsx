import Home from "@/views/Home";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("tr", "home");
export default function Page() {
  return <Home lang="tr" />;
}
