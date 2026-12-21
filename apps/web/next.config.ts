import type { NextConfig } from "next";
import { LOCALE_COOKIE } from "./src/lib/locale-cookie";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
  redirects() {
    // Temporary, so browsers don't cache a language choice the visitor may change.
    return Promise.resolve([
      {
        source: "/",
        has: [{ type: "cookie", key: LOCALE_COOKIE, value: "(?<lang>mn|en)" }],
        destination: "/:lang",
        permanent: false,
      },
      // Mongolian is the default locale.
      { source: "/", destination: "/mn", permanent: false },
    ]);
  },
};

export default nextConfig;
