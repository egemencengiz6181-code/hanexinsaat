import type { NextConfig } from "next";

const config: NextConfig = {
  // Statik çıktı: `npm run build` sonrası `out/` klasörü her hostinge yüklenebilir.
  output: "export",
  trailingSlash: true,
  agentRules: false,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
  turbopack: { root: __dirname },
};
export default config;
