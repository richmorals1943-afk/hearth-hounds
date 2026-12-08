// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Public site URL, with https:// and no trailing slash.
// The sitemap and the canonical link on each page are built from this value.
// https://dogbreed-facts.com is the planned domain and is not connected yet,
// so this stays the live Cloudflare Workers address.
const site = "https://hearth-hounds.richmorals1943.workers.dev";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site,
  // "static" means `npm run build` writes plain HTML files into dist/.
  // Cloudflare Pages can host that folder with no Node server running.
  output: "static",
  integrations: [sitemap()],
});
