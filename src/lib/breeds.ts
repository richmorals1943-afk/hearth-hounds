import type { CollectionEntry } from "astro:content";

/**
 * Alphabetical by the name in frontmatter, not by the file name.
 * getCollection() does not promise an order, so every page that lists
 * breeds should sort them. Similar to ORDER BY name in a query.
 */
export function sortByName(
  breeds: CollectionEntry<"breeds">[],
): CollectionEntry<"breeds">[] {
  return breeds.toSorted((a, b) => a.data.name.localeCompare(b.data.name));
}
