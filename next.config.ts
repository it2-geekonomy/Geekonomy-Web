import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  devIndicators: false,

  async redirects() {
    return [
      {
        source: "/blog/seo-for-plumbers-proven-techniques-to-rank-on-google",
        destination: "/blog/seo-for-plumbers-proven-techniques-to-rank",
        permanent: true,
      },
      {
        source: "/blog/why-responsive-web-design-is-essential",
        destination: "/blog/what-makes-a-good-business-website-in-the-uk",
        permanent: true,
      },
      { source: "/30", destination: "/", permanent: true },
      { source: "/1", destination: "/", permanent: true },
      { source: "/seo-company-bexley-georgia", destination: "/", permanent: true },
      { source: "/59", destination: "/", permanent: true },
      { source: "/47", destination: "/", permanent: true },
      { source: "/24", destination: "/", permanent: true },
      { source: "/62", destination: "/", permanent: true },
      { source: "/65", destination: "/", permanent: true },
      { source: "/19", destination: "/", permanent: true },
      { source: "/31", destination: "/", permanent: true },
      { source: "/16", destination: "/", permanent: true },
      { source: "/43", destination: "/", permanent: true },
      { source: "/our-work", destination: "/how-we-work", permanent: true },
      { source: "/success-lab", destination: "/", permanent: true },
    ];
  },

  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-67a4c50822e240c78b2f040321a1da26.r2.dev",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;