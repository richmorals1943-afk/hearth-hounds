// After the static build, write Cloudflare `_redirects` rules so HTML pages
// requested without a trailing slash answer 301 instead of the platform
// default 307. Only real folder pages are listed. The home page, files
// with extensions, `/_astro/` assets, and unknown paths are left alone.

import { readdir, writeFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

async function collectIndexHtml(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectIndexHtml(path)));
    } else if (entry.isFile() && entry.name === "index.html") {
      files.push(path);
    }
  }
  return files;
}

async function writeRedirects(distDir, logger) {
  const indexFiles = await collectIndexHtml(distDir);
  const routes = [];

  for (const file of indexFiles) {
    const rel = relative(distDir, file).split(sep).join("/");
    if (rel === "index.html") continue;

    const route = `/${rel.slice(0, -"/index.html".length)}`;
    if (route === "/404") continue;
    routes.push(route);
  }

  routes.sort();

  const lines = [
    "# Permanent trailing-slash redirects for built HTML pages.",
    "# Cloudflare Workers Static Assets html_handling would otherwise use 307.",
    ...routes.map((route) => `${route} ${route}/ 301`),
    "",
  ];

  await writeFile(join(distDir, "_redirects"), lines.join("\n"));
  logger.info(`Wrote ${routes.length} trailing-slash 301 redirects to _redirects`);
}

export default function trailingSlashRedirects() {
  return {
    name: "trailing-slash-redirects",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        await writeRedirects(fileURLToPath(dir), logger);
      },
    },
  };
}
