import { FakeD1 } from "./fake-d1";

/** Stands in for `cloudflare:workers` under Vitest (see vitest.config.mjs). Tests replace `env.DB` per test. */
export const env = {
  WEB_ORIGIN: "https://web.example",
  DB: new FakeD1(),
};
