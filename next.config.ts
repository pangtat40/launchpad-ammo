import type { NextConfig } from "next";
// STATIC_EXPORT=1 builds the public DEMO for GitHub Pages (no API routes;
// the client falls back to localStorage + direct public RPC reads).
const staticExport = process.env.STATIC_EXPORT === "1";
const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(process.env.DIST_DIR ? { distDir: process.env.DIST_DIR } : {}),
  ...(staticExport
    ? {
        output: "export" as const,
        basePath: process.env.BASE_PATH || "/launchpad-ammo",
        images: { unoptimized: true },
      }
    : {}),
};
export default nextConfig;
