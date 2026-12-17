// Allowed values for the breed Markdown files.
//
// src/content.config.ts imports these lists into the Zod schema, so a typo
// in a Markdown file fails the build instead of silently publishing bad data.
// The labels are what visitors see. The values are what you type in frontmatter.
//
// To allow a new group or size:
//   1. Add the lowercase value to the array.
//   2. Add a matching label below.
// Existing breed files do not have to change unless you rename a value.

export const SIZES = ["small", "medium", "large"] as const;
export type BreedSize = (typeof SIZES)[number];

// purebred is the default in the schema, so older breed files do not set it.
// mix is a designer cross. It is not an AKC-recognized breed.
export const KINDS = ["purebred", "mix"] as const;
export type BreedKind = (typeof KINDS)[number];

export const KIND_LABELS: Record<BreedKind, string> = {
  purebred: "Purebred",
  mix: "Mixed Breed",
};

export const SIZE_LABELS: Record<BreedSize, string> = {
  small: "Small",
  medium: "Medium",
  large: "Large",
};

export const GROUPS = [
  "sporting",
  "herding",
  "hound",
  "working",
  "terrier",
  "toy",
  "non-sporting",
  "mixed",
] as const;
export type BreedGroup = (typeof GROUPS)[number];

export const GROUP_LABELS: Record<BreedGroup, string> = {
  sporting: "Sporting",
  herding: "Herding",
  hound: "Hound",
  working: "Working",
  terrier: "Terrier",
  toy: "Toy",
  "non-sporting": "Non-Sporting",
  mixed: "Mixed Breed",
};

// Named focuses for a wide crop. Cards, Compare, the quiz, and the share
// image are shorter than a tall portrait. "center" is the middle of the file.
// "top" keeps the head when the dog is standing or sitting upright.
// A breed file may also use a CSS position such as "50% 20%". That check
// lives in src/lib/image-position.ts, because Sharp cannot take the percentage.
export const IMAGE_POSITIONS = ["center", "top", "bottom", "left", "right"] as const;
export type ImagePosition = (typeof IMAGE_POSITIONS)[number];

export const SHEDDING = ["low", "moderate", "heavy"] as const;
export type Shedding = (typeof SHEDDING)[number];

export const SHEDDING_LABELS: Record<Shedding, string> = {
  low: "Low",
  moderate: "Moderate",
  heavy: "Heavy",
};

// Index 0 is unused so a score of 1 reads HINTS[1]. The schema only allows 1–5.
export const ENERGY_HINTS = [
  "",
  "Couch-first. A short walk is plenty.",
  "Easy daily walks, then a nap.",
  "A solid walk most days.",
  "Needs a long outing and something to do.",
  "High drive. Plan work, play, or both.",
] as const;

export const GROOMING_HINTS = [
  "",
  "A quick brush now and then.",
  "Weekly brushing covers it.",
  "Brush several times a week.",
  "Set aside real grooming time each week.",
  "Coat care is part of the daily routine.",
] as const;
