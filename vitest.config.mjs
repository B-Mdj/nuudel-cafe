import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // `cloudflare:workers` only exists in the Workers runtime. API tests get a stub with an in-memory D1.
    alias: {
      "cloudflare:workers": fileURLToPath(new URL("./apps/api/src/test/cloudflare-workers-stub.ts", import.meta.url)),
    },
  },
  test: { include: ["apps/*/src/**/*.test.ts", "packages/*/src/**/*.test.ts"] },
});
