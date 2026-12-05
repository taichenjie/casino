import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static, so the build is plain files in out/ that any static host (Cloudflare) can serve.
  output: "export",
  // Lets phones on the same Wi-Fi open the dev server by the laptop's local address.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*", "*.local", "*.trycloudflare.com"],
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
