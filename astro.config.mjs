// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { lastmodForSitemapUrl } from "./src/lib/sitemap-lastmod.mjs";
import trailingSlashRedirects from "./src/integrations/trailing-slash-redirects.mjs";

// Public site URL, with https:// and no trailing slash.
// The sitemap and the canonical link on each page are built from this value.
const site = "https://dogbreed-facts.com";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site,
  // Pages are folders (`/about/index.html`). `always` makes the dev server
  // use the same trailing slash the build already puts on Astro.url,
  // canonicals, and the sitemap. The host still serves those folders.
  trailingSlash: "always",
  // "static" means `npm run build` writes plain HTML files into dist/.
  // Cloudflare Pages can host that folder with no Node server running.
  output: "static",
  integrations: [
    sitemap({
      serialize(item) {
        // Git commit dates, when the clone has full history. A shallow
        // Cloudflare clone skips lastmod rather than dating every old
        // page as "today". See src/lib/sitemap-lastmod.mjs.
        const lastmod = lastmodForSitemapUrl(item.url);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
    trailingSlashRedirects(),
  ],
  image: {
    // Named positions still go through Sharp. A percentage such as "50% 20%"
    // is turned into a crop first. See src/image-service.ts.
    service: {
      entrypoint: "./src/image-service.ts",
    },
  },
});
