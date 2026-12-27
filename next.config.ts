import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export: fast, cheap and works on Vercel or any static host.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
