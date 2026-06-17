import config from "@/app/core/constants/config";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: config.imagesKnownHosts,
      }
    ]
  }
};

export default nextConfig;
