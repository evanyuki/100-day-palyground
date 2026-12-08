import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    ...(process.platform === "win32"
      ? { turbopackPluginRuntimeStrategy: "forceWorkerThreads" as const }
      : {}),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
