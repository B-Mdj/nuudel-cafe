import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
  redirects() {
    // Mongolian is the default locale. Temporary, so the default can change without browsers caching it.
    return Promise.resolve([{ source: "/", destination: "/mn", permanent: false }]);
  },
};

export default nextConfig;
