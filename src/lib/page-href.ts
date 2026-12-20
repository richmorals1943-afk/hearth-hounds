// Each page is a folder with an index.html file, so the address that
// answers without a redirect ends in a slash: /breeds/beagle/index.html
// is /breeds/beagle/. A link that omits the slash is a different URL.
// The host then answers with a 301 redirect. Files, hashes, and the home
// page are not folders, so they stay as they are.

const ASSET_EXTENSION =
  /\.(?:avif|css|gif|ico|jpeg|jpg|js|json|map|mjs|png|svg|txt|webp|woff2?|xml)$/i;

function suffixAt(href: string): number {
  const hash = href.indexOf("#");
  const query = href.indexOf("?");
  if (hash === -1) return query === -1 ? href.length : query;
  if (query === -1) return hash;
  return Math.min(hash, query);
}

/** Internal page URL with the trailing slash the built file actually uses. */
export function pageHref(href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;

  const splitAt = suffixAt(href);
  const path = href.slice(0, splitAt);
  const suffix = href.slice(splitAt);

  if (path === "/" || path.endsWith("/")) return href;
  if (path === "/_astro" || path.startsWith("/_astro/")) return href;
  if (ASSET_EXTENSION.test(path)) return href;

  return `${path}/${suffix}`;
}

/** True when the address bar is this page, or a page inside it. `/` matches only the home page. */
export function isCurrentPage(pathname: string, href: string): boolean {
  const current = directoryPath(pathname);
  const target = directoryPath(href);
  if (target === "/") return current === "/";
  return current === target || current.startsWith(target);
}

function directoryPath(href: string): string {
  const slashed = pageHref(href);
  return slashed.slice(0, suffixAt(slashed));
}
