import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.prod.website-files.com" },
      { protocol: "https", hostname: "brodierec.com" },
      { protocol: "https", hostname: "swqzujcrjyaowijzwdqq.supabase.co" },
      { protocol: "https", hostname: "middle-jasper-34625958.figma.site" },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
