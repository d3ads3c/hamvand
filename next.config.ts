import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    qualities: [25, 50, 70, 75, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "hamvand.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "storage.hamvand.net",
        pathname: "/**",
      },
    ],
  },
  allowedDevOrigins: ["10.173.245.202"],
};

export default nextConfig;
