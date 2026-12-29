import data from "@/lib/images.json";

type Entry = { w: number; h: number; s: number[] };
const images = data as Record<string, Entry>;

export default function Img({ name, alt, sizes = "100vw", eager = false, className }: { name: string; alt: string; sizes?: string; eager?: boolean; className?: string }) {
  const i = images[name];
  return (
    <img
      src={`/img/${name}-${i.s[i.s.length - 1]}.webp`}
      srcSet={i.s.map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes} width={i.w} height={i.h} alt={alt} className={className}
      loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async"
    />
  );
}
