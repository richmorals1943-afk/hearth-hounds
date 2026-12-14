import type { CollectionEntry } from "astro:content";
import { pageHref } from "./page-href";

export type ParentLink = {
  name: string;
  href: string | null;
};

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

/**
 * Parents named on a mix. A slug becomes a link only when that breed file
 * exists. A name with no slug stays text, so the page never links to a 404.
 */
export function parentLinks(
  breed: CollectionEntry<"breeds">,
  all: CollectionEntry<"breeds">[],
): ParentLink[] {
  return breed.data.parents.map((parent) => {
    if (!parent.slug) return { name: parent.name, href: null };
    if (parent.slug === breed.id) {
      throw new Error(`${breed.id} lists itself as a parent.`);
    }
    const match = all.find((entry) => entry.id === parent.slug);
    if (!match) {
      throw new Error(
        `${breed.id} lists parent "${parent.slug}", and that breed file does not exist. Remove the slug to show the name without a link.`,
      );
    }
    return { name: match.data.name, href: pageHref(`/breeds/${match.id}`) };
  });
}

/** Mixes in this guide that name parentId as a parent. */
export function mixesOf(
  parentId: string,
  all: CollectionEntry<"breeds">[],
): CollectionEntry<"breeds">[] {
  return sortByName(
    all.filter((breed) => breed.data.parents.some((parent) => parent.slug === parentId)),
  );
}
