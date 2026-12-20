// Picks the "Similar breeds" cards on each breed page.
//
// The pick is deterministic: the same breed files always produce the same
// three cards, in the same order. Scores come from the facts already on
// the page (size, group, energy, coat, kids, temperament). A later pass
// makes sure every breed is linked from at least one other breed page,
// so quieter or newer pages still get an internal link.

import type { CollectionEntry } from "astro:content";
import type { BreedSize, Shedding } from "./options";

export const SIMILAR_BREED_COUNT = 3;

type Breed = CollectionEntry<"breeds">;

const SIZE_ORDER: Record<BreedSize, number> = {
  small: 0,
  medium: 1,
  large: 2,
};

const SHED_ORDER: Record<Shedding, number> = {
  low: 0,
  moderate: 1,
  heavy: 2,
};

function byId(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

function nameTokens(name: string): string[] {
  return name
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter((token) => token.length > 0);
}

/** True when every word of the shorter name appears in the longer one. Toy Poodle / Poodle. */
function namesOverlap(a: string, b: string): boolean {
  const left = nameTokens(a);
  const right = nameTokens(b);
  if (left.length === 0 || right.length === 0) return false;
  const [shorter, longer] = left.length <= right.length ? [left, right] : [right, left];
  const longerSet = new Set(longer);
  return shorter.every((token) => longerSet.has(token));
}

/** Golden Retriever / Labrador Retriever share "retriever". Short words are ignored. */
function sharedLongTokens(a: string, b: string): boolean {
  const left = new Set(nameTokens(a).filter((token) => token.length >= 7));
  return nameTokens(b).some((token) => token.length >= 7 && left.has(token));
}

function parentSlugs(breed: Breed): Set<string> {
  const slugs = new Set<string>();
  for (const parent of breed.data.parents) {
    if (parent.slug) slugs.add(parent.slug);
  }
  return slugs;
}

/**
 * Breeds this page already links: parent breeds on a mix, and the
 * Popular mixes listed on a parent. Similar breeds should not repeat them.
 */
export function alreadyLinkedBreedIds(breed: Breed, all: Breed[]): Set<string> {
  const ids = parentSlugs(breed);
  for (const other of all) {
    if (other.data.parents.some((parent) => parent.slug === breed.id)) {
      ids.add(other.id);
    }
  }
  return ids;
}

function temperamentOverlap(a: Breed, b: Breed): number {
  const left = new Set(a.data.temperament.map((trait) => trait.toLowerCase()));
  let shared = 0;
  for (const trait of b.data.temperament) {
    if (left.has(trait.toLowerCase())) shared += 1;
  }
  return shared;
}

function sharedParentCount(a: Breed, b: Breed): number {
  const left = parentSlugs(a);
  let shared = 0;
  for (const slug of parentSlugs(b)) {
    if (left.has(slug)) shared += 1;
  }
  return shared;
}

/** Higher means the two breeds are a closer match for a visitor comparing dogs. */
export function similarityScore(a: Breed, b: Breed): number {
  let score = 0;

  const sizeGap = Math.abs(SIZE_ORDER[a.data.size] - SIZE_ORDER[b.data.size]);
  if (sizeGap === 0) score += 9;
  else if (sizeGap === 1) score += 5;

  if (a.data.group === b.data.group && a.data.group !== "mixed") score += 6;
  if (a.data.kind === "mix" && b.data.kind === "mix") score += 5;
  else if (a.data.kind === b.data.kind) score += 1;

  score += 2 * (5 - Math.abs(a.data.energyLevel - b.data.energyLevel));
  score += 2 * (4 - Math.min(4, Math.abs(a.data.groomingNeeds - b.data.groomingNeeds)));

  const shedGap = Math.abs(SHED_ORDER[a.data.shedding] - SHED_ORDER[b.data.shedding]);
  if (shedGap === 0) score += 5;
  else if (shedGap === 1) score += 2;

  if (a.data.goodWithKids === b.data.goodWithKids) score += 2;
  score += Math.min(3, temperamentOverlap(a, b)) * 2;
  // A shared Poodle parent should not make a small Cavapoo recommend a
  // large Goldendoodle ahead of other small companions.
  score += sharedParentCount(a, b) * (sizeGap === 2 ? 3 : 8);
  if (namesOverlap(a.data.name, b.data.name)) score += 5;
  else if (sharedLongTokens(a.data.name, b.data.name)) score += 3;

  return score;
}

type Ranked = { breed: Breed; score: number };

function rankedCandidates(breed: Breed, all: Breed[], blocked: Set<string>): Ranked[] {
  return all
    .filter((candidate) => candidate.id !== breed.id && !blocked.has(candidate.id))
    .map((candidate) => ({ breed: candidate, score: similarityScore(breed, candidate) }))
    .sort((left, right) => {
      if (right.score !== left.score) return right.score - left.score;
      return byId(left.breed.id, right.breed.id);
    });
}

function incomingCounts(picks: Map<string, Breed[]>): Map<string, number> {
  const counts = new Map<string, number>();
  for (const chosen of picks.values()) {
    for (const breed of chosen) {
      counts.set(breed.id, (counts.get(breed.id) ?? 0) + 1);
    }
  }
  return counts;
}

function replacePick(list: Breed[], outgoingId: string, incoming: Breed): Breed[] {
  return list.map((breed) => (breed.id === outgoingId ? incoming : breed));
}

/**
 * After the closest matches are chosen, place any breed that still has
 * no incoming similar-breed link onto the page where it fits best,
 * without dropping a breed that would then have zero incoming links.
 */
function coverUnlinked(all: Breed[], picks: Map<string, Breed[]>, blockedById: Map<string, Set<string>>): void {
  const bySlug = new Map(all.map((breed) => [breed.id, breed]));
  const ids = all.map((breed) => breed.id).sort(byId);

  for (let pass = 0; pass < all.length; pass++) {
    const incoming = incomingCounts(picks);
    const uncovered = ids.filter((id) => (incoming.get(id) ?? 0) === 0);
    if (uncovered.length === 0) return;

    let placed = false;
    for (const targetId of uncovered) {
      const target = bySlug.get(targetId);
      if (!target) continue;

      let best:
        | {
            hostId: string;
            victimId: string;
            score: number;
          }
        | undefined;

      for (const host of all) {
        if (host.id === target.id) continue;
        const blocked = blockedById.get(host.id);
        if (blocked?.has(target.id)) continue;
        const current = picks.get(host.id) ?? [];
        if (current.some((breed) => breed.id === target.id)) continue;

        const replaceable = current
          .filter((breed) => (incoming.get(breed.id) ?? 0) > 1)
          .sort((left, right) => {
            const scoreGap = similarityScore(host, left) - similarityScore(host, right);
            if (scoreGap !== 0) return scoreGap;
            return byId(left.id, right.id);
          });
        if (replaceable.length === 0) continue;

        const victim = replaceable[0];
        const score = similarityScore(host, target);
        if (
          !best ||
          score > best.score ||
          (score === best.score && byId(host.id, best.hostId) < 0)
        ) {
          best = { hostId: host.id, victimId: victim.id, score };
        }
      }

      if (!best) continue;
      const current = picks.get(best.hostId);
      if (!current) continue;
      picks.set(best.hostId, replacePick(current, best.victimId, target));
      placed = true;
      break;
    }

    if (!placed) return;
  }
}

/**
 * Three similar breeds for every page, keyed by breed id.
 * Each list excludes the breed itself and anyone already linked in
 * Parents or Popular mixes.
 */
export function similarBreedsById(all: Breed[]): Map<string, Breed[]> {
  const picks = new Map<string, Breed[]>();
  const blockedById = new Map<string, Set<string>>();

  const ordered = all.toSorted((left, right) => byId(left.id, right.id));
  for (const breed of ordered) {
    const blocked = alreadyLinkedBreedIds(breed, ordered);
    blockedById.set(breed.id, blocked);
    const chosen = rankedCandidates(breed, ordered, blocked)
      .slice(0, SIMILAR_BREED_COUNT)
      .map((entry) => entry.breed);
    picks.set(breed.id, chosen);
  }

  coverUnlinked(ordered, picks, blockedById);

  for (const [id, chosen] of picks) {
    const host = ordered.find((breed) => breed.id === id);
    if (!host) continue;
    picks.set(
      id,
      chosen.toSorted((left, right) => {
        const scoreGap = similarityScore(host, right) - similarityScore(host, left);
        if (scoreGap !== 0) return scoreGap;
        return byId(left.id, right.id);
      }),
    );
  }

  return picks;
}
