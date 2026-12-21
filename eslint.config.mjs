import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import tseslint from "typescript-eslint";

const WEB_FILES = ["apps/web/**/*.{ts,tsx,js,mjs}"];
const forWeb = (configs) => configs.filter((c) => c.rules || c.plugins).map((c) => ({ ...c, files: WEB_FILES }));

export default defineConfig([
  globalIgnores([
    "**/.next/**",
    "**/.open-next/**",
    "**/.wrangler/**",
    "**/dist/**",
    "**/next-env.d.ts",
    "**/worker-configuration.d.ts",
    "**/cloudflare-env.d.ts",
  ]),
  ...forWeb([...nextVitals, ...nextTypescript]),
  { files: WEB_FILES, settings: { next: { rootDir: "apps/web" } } },
  {
    files: ["apps/api/**/*.ts", "packages/**/*.ts"],
    extends: [tseslint.configs.recommended],
  },
  {
    files: ["apps/*/src/**/*.{ts,tsx}", "packages/*/src/**/*.ts"],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } },
    rules: {
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-misused-promises": ["error", { checksVoidReturn: { arguments: false } }],
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/explicit-module-boundary-types": "error",
    },
  },
]);
