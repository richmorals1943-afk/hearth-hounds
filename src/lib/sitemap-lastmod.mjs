// Last-modified dates for the sitemap.
//
// Git commit dates are the honest source: they say when the file that
// builds the page last changed. Cloudflare and other hosts sometimes
// clone with --depth 1. In a shallow clone, `git log` can report the
// clone boundary as if every older file changed that day. When the
// clone is shallow, or git is missing, this module leaves lastmod off
// rather than publishing a misleading date.

import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");

/** @type {boolean | undefined} */
let gitDatesReliable;

/** @type {Map<string, string | null>} */
const fileDates = new Map();

function git(args) {
  return execFileSync("git", args, {
    cwd: ROOT,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();
}

function canUseGitDates() {
  if (gitDatesReliable !== undefined) return gitDatesReliable;
  try {
    gitDatesReliable = git(["rev-parse", "--is-shallow-repository"]) === "false";
  } catch {
    gitDatesReliable = false;
  }
  return gitDatesReliable;
}

/** @param {string} relativePath */
function lastCommitIso(relativePath) {
  if (fileDates.has(relativePath)) return fileDates.get(relativePath) ?? null;
  const absolute = join(ROOT, relativePath);
  if (!existsSync(absolute) || !canUseGitDates()) {
    fileDates.set(relativePath, null);
    return null;
  }
  try {
    const iso = git(["log", "-1", "--format=%cI", "--", relativePath]);
    const value = iso.length > 0 ? iso : null;
    fileDates.set(relativePath, value);
    return value;
  } catch {
    fileDates.set(relativePath, null);
    return null;
  }
}

/** @param {string[]} relativePaths */
function newestIso(relativePaths) {
  let newest = null;
  for (const relativePath of relativePaths) {
    const iso = lastCommitIso(relativePath);
    if (!iso) continue;
    if (!newest || iso > newest) newest = iso;
  }
  return newest;
}

/**
 * Source files whose last commit should move this page's lastmod.
 * Breed pages follow the Markdown row and the shared breed template.
 *
 * @param {string} pageUrl
 * @returns {string[]}
 */
export function sourcesForSitemapUrl(pageUrl) {
  const pathname = new URL(pageUrl).pathname;

  if (pathname === "/") return ["src/pages/index.astro"];
  if (pathname === "/breeds/") return ["src/pages/breeds/index.astro"];

  const breed = pathname.match(/^\/breeds\/([^/]+)\/$/);
  if (breed) {
    return [`src/content/breeds/${breed[1]}.md`, "src/pages/breeds/[slug].astro"];
  }

  if (pathname === "/compare/") return ["src/pages/compare.astro", "src/lib/comparisons.ts"];
  const comparison = pathname.match(/^\/compare\/([^/]+)\/$/);
  if (comparison) {
    return ["src/lib/comparisons.ts", "src/pages/compare/[slug].astro"];
  }

  if (pathname === "/guides/") return ["src/pages/guides/index.astro"];
  const guide = pathname.match(/^\/guides\/([^/]+)\/$/);
  if (guide) return [`src/pages/guides/${guide[1]}.astro`];

  const simple = pathname.match(/^\/([^/]+)\/$/);
  if (simple) return [`src/pages/${simple[1]}.astro`];

  return [];
}

/**
 * ISO date for one sitemap URL, or undefined when a reliable git date
 * is not available.
 *
 * @param {string} pageUrl
 * @returns {string | undefined}
 */
export function lastmodForSitemapUrl(pageUrl) {
  return newestIso(sourcesForSitemapUrl(pageUrl)) ?? undefined;
}
