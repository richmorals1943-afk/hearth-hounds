// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// The full public address of the site, with https:// and no slash at the end.
// The sitemap and the canonical link on each page are built from this value.
// This is the live Cloudflare Workers address. Include https:// and no slash at the end.
const site = "https://hearth-hounds.richmorals1943.workers.dev";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site,
  // "static" means `npm run build` writes plain HTML files into dist/.
  // Cloudflare Pages can host that folder with no Node server running.
  output: "static",
  integrations: [sitemap()],
});
