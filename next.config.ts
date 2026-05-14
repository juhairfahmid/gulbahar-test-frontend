import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://api.gulbahar.halima.com.bd/api/:path*",
      },
    ];
  },
};

export default nextConfig;