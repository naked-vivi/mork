import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const BUILD_ONLY_PACKAGES = [
  "node_modules/prisma/**",
  "node_modules/@prisma/dev/**",
  "node_modules/@prisma/studio-core/**",
  "node_modules/@prisma/engines/**",
  "node_modules/@prisma/client/runtime/query_compiler_*",
  "node_modules/@electric-sql/**",
  "node_modules/wrangler/**",
  "node_modules/miniflare/**",
  "node_modules/workerd/**",
  "node_modules/@cloudflare/workerd-*/**",
];

const nextConfig: NextConfig = {
  outputFileTracingExcludes: {
    "/*": BUILD_ONLY_PACKAGES,
    "/**": BUILD_ONLY_PACKAGES,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

initOpenNextCloudflareForDev();
