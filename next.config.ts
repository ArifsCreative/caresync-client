import type { NextConfig } from "next";
import { getApiOrigin } from "./src/config/api-origin";

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  // The browser only ever talks to this site, so cookies stay first-party and CORS is not needed.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${getApiOrigin()}/api/:path*` }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
