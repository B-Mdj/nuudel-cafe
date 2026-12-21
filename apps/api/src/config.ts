import { env } from "cloudflare:workers";
import { parseConfig } from "./lib/parse-config";

export const config = parseConfig(env);
