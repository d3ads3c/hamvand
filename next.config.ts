import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    images: {
    qualities: [25, 50, 75],
  },
allowedDevOrigins:["10.173.245.202"]
};

export default nextConfig;
