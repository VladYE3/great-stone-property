import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: ["10.7.0.60", "10.7.0.55", "10.7.0.109"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "industrialpark.by", port: "", pathname: "/upload/**", search: "" }],
  },
  async redirects() {
    return [{ source: "/legacy.html", destination: "/", permanent: true }];
  },
};

export default nextConfig;
