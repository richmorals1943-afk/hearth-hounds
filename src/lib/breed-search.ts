// Search terms for the All Breeds filter.
//
// The breed list prints every card into the HTML. The browser script then
// hides cards that do not match. This helper builds the text each card is
// searched against: the breed name, the file slug, the group label, parent
// breeds on a mix, and alternate names already written in the article.
//
// Summaries and health notes are left out on purpose. Those paragraphs
// mention coats, walks, and medical terms, and matching them would bury
// the breed the visitor actually typed.

import type { CollectionEntry } from "astro:content";
import { GROUP_LABELS } from "./options";

const ALIAS_PATTERNS = [
  /\b(?:also|often|usually) called (?:the |a |an )?([^,.]+)/gi,
  /\bspell the same dog ([A-Za-z][A-Za-z'-]*(?: [A-Za-z][A-Za-z'-]*)*)/gi,
];

// Nicknames the articles use without a "called" phrase.
const EXTRA_ALIASES: Record<string, string[]> = {
  "great-pyrenees": ["Pyrenean Mountain Dog"],
  "yorkshire-terrier": ["Yorkie"],
};

/** Lowercase, drop punctuation, and collapse spaces so "Shih-Poo" matches "shih poo". */
export function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function aliasesFromText(text: string): string[] {
  const aliases: string[] = [];
  for (const pattern of ALIAS_PATTERNS) {
    pattern.lastIndex = 0;
    for (const match of text.matchAll(pattern)) {
      const alias = match[1]?.trim();
      if (alias) aliases.push(alias);
    }
  }
  return aliases;
}

/** Normalized haystack stored on each breed card as data-search. */
export function breedSearchHaystack(breed: CollectionEntry<"breeds">): string {
  const { data } = breed;
  const parts = [
    data.name,
    breed.id.replaceAll("-", " "),
    GROUP_LABELS[data.group],
    data.group.replaceAll("-", " "),
    ...data.parents.map((parent) => parent.name),
    ...aliasesFromText(data.summary),
    ...aliasesFromText(breed.body ?? ""),
    ...(EXTRA_ALIASES[breed.id] ?? []),
  ];
  return normalizeSearch(parts.join(" "));
}

/** True when every query token appears in the haystack, ignoring hyphens and spaces. */
export function matchesSearch(haystack: string, query: string): boolean {
  const q = normalizeSearch(query);
  if (!q) return true;

  const h = normalizeSearch(haystack);
  if (h.includes(q)) return true;

  const compactHaystack = h.replaceAll(" ", "");
  const compactQuery = q.replaceAll(" ", "");
  if (compactHaystack.includes(compactQuery)) return true;

  return q.split(" ").every(
    (token) => h.includes(token) || compactHaystack.includes(token),
  );
}
