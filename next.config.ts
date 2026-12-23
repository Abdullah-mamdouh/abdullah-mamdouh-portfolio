import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/:locale(en|ar)/projects/ghassal-lundria",
        destination: "/:locale/projects/ghassal",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
