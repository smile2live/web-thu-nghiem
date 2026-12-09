import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  webpack(config, { dev }) {
    const tailwindLoader = {
      loader: require.resolve("@tailwindcss/turbopack"),
      options: {
        base: process.cwd(),
        optimize: !dev,
      },
    };

    for (const rule of config.module.rules) {
      if (!rule || typeof rule !== "object" || !Array.isArray(rule.oneOf)) {
        continue;
      }
      for (const oneOfRule of rule.oneOf) {
        if (
          !oneOfRule ||
          typeof oneOfRule !== "object" ||
          !Array.isArray(oneOfRule.use)
        ) {
          continue;
        }
        const usesPostcss = oneOfRule.use.some(
          (u: unknown) =>
            typeof u === "object" &&
            u !== null &&
            "loader" in u &&
            typeof (u as { loader?: unknown }).loader === "string" &&
            (u as { loader: string }).loader.includes("postcss-loader")
        );
        if (usesPostcss) {
          oneOfRule.use.push(tailwindLoader);
        }
      }
    }

    return config;
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; worker-src 'self' blob:; frame-ancestors 'none';",
          },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
