import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "sentimenttech.net",
          },
        ],
        destination: "https://www.sentimenttech.net/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
