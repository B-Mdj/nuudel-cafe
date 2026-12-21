import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No incremental cache: pages are static and all data comes from the API.
export default defineCloudflareConfig();
