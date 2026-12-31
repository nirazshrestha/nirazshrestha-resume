import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: Object.entries({
          "X-Content-Type-Options": "nosniff",
          "Referrer-Policy": "strict-origin-when-cross-origin",
          "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
          "Content-Security-Policy":
            "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
        }).map(([key, value]) => ({ key, value })),
      },
    ];
  },
};
export default config;
