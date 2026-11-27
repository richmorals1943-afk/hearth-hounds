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
};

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
