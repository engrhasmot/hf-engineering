import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 828, 1080, 1200, 1920],
    minimumCacheTTL: 60 * 60 * 24,
  },
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "date-fns",
      "lodash",
    ],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },
  async headers() {
    return [
      {
        // Admin must never serve a stale bundle after a deploy: an old
        // admin edit form once regenerated a published blog slug.
        source: "/admin/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0, must-revalidate" },
        ],
      },
      {
        source: "/api/admin/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0, must-revalidate" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/services/admin/:path*",
        destination: "/admin/:path*",
        permanent: true,
      },
      {
        source: "/services/track-plan",
        destination: "/track-plan",
        permanent: true,
      },
      {
        source: "/services/pay",
        destination: "/pay",
        permanent: true,
      },
      {
        source: "/services/client-portal",
        destination: "/client-portal",
        permanent: true,
      },
      {
        source: "/track",
        destination: "/track-plan",
        permanent: true,
      },
      {
        source: "/tracking",
        destination: "/track-plan",
        permanent: true,
      },
      {
        source: "/plans",
        destination: "/track-plan",
        permanent: true,
      },
      {
        source: "/payment",
        destination: "/pay",
        permanent: true,
      },
      {
        source: "/payments",
        destination: "/pay",
        permanent: false,
      },
      {
        source: "/hasmot",
        destination: "/card",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
