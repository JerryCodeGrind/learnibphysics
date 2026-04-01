import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/:slug(motion|matter|waves|fields|nuclear)",
        destination: "/",
      },
    ];
  },
};

export default nextConfig;