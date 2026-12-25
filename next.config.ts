import type { NextConfig } from "next";

const forever = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

/** `npm run build:pages` makes plain files for GitHub Pages, which has no server to set headers. */
const pages: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH,
  reactStrictMode: true,
};

const server: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // These file names change when their contents change, so browsers can keep them.
      { source: "/_client/:path*", headers: forever },
      { source: "/fonts/:path*", headers: forever },
      {
        source: "/:file(.*\\.(?:avif|webp|png|jpg|svg|ico))",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default process.env.PAGES === "1" ? pages : server;
