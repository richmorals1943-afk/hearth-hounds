// Helpful gear on each breed page.
//
// One catalog, one matching pass. The same breed facts always produce the
// same three picks, in the same order. Links are Amazon searches, not ASINs,
// so a discontinued product does not break the page.
//
// Matching reads the breed schema (size, weight, shedding, energy, grooming,
// group, temperament, health notes) and the article text. Special cases such
// as a flat face or a long back are also listed by slug, because those facts
// are not their own columns.

import type { CollectionEntry } from "astro:content";
import { amazonSearchUrl } from "./affiliate";
import type { BreedGroup, BreedSize, Shedding } from "./options";

export const HELPFUL_GEAR_COUNT = 3;

type Breed = CollectionEntry<"breeds">;

export type SizeBand = "toy" | "small" | "medium" | "large" | "giant";

export type GearPick = {
  id: string;
  title: string;
  reason: string;
  href: string;
};

type Profile = {
  id: string;
  name: string;
  size: BreedSize;
  band: SizeBand;
  group: BreedGroup;
  energy: number;
  grooming: number;
  shedding: Shedding;
  text: string;
  brachy: boolean;
  wrinkly: boolean;
  sighthound: boolean;
  waterDog: boolean;
  coldSensitive: boolean;
  longBack: boolean;
  bloatProne: boolean;
  foodMotivated: boolean;
  earCare: boolean;
  curlyOrLong: boolean;
  doubleCoat: boolean;
  shortCoat: boolean;
  mats: boolean;
  heavyCoatHeat: boolean;
};

type CatalogItem = {
  id: string;
  grooming: boolean;
  title: (profile: Profile) => string;
  query: (profile: Profile) => string;
  reason: (profile: Profile) => string;
  score: (profile: Profile) => number;
};

const BRACHY = new Set([
  "boston-terrier",
  "boxer",
  "english-bulldog",
  "french-bulldog",
  "pekingese",
  "pug",
  "puggle",
  "shih-poo",
  "shih-tzu",
]);

const WRINKLY = new Set([
  "basset-hound",
  "bloodhound",
  "boston-terrier",
  "boxer",
  "bullmastiff",
  "chinese-shar-pei",
  "english-bulldog",
  "fila-brasileiro",
  "french-bulldog",
  "mastiff",
  "pekingese",
  "pug",
  "puggle",
]);

const SIGHTHOUND = new Set([
  "borzoi",
  "greyhound",
  "irish-wolfhound",
  "italian-greyhound",
  "mudhol-hound",
  "whippet",
]);

const WATER_DOG = new Set([
  "chesapeake-bay-retriever",
  "flat-coated-retriever",
  "golden-retriever",
  "labrador-retriever",
  "newfoundland",
  "portuguese-water-dog",
]);

const COLD_SENSITIVE = new Set([
  "chihuahua",
  "chiweenie",
  "chorkie",
  "greyhound",
  "italian-greyhound",
  "weimaraner",
  "whippet",
]);

const LONG_BACK = new Set([
  "basset-hound",
  "cardigan-welsh-corgi",
  "chiweenie",
  "dachshund",
  "pembroke-welsh-corgi",
]);

const FOOD_MOTIVATED = new Set([
  "basset-hound",
  "beagle",
  "english-bulldog",
  "french-bulldog",
  "golden-retriever",
  "labrador-retriever",
  "pug",
  "puggle",
]);

const EAR_CARE = new Set([
  "basset-hound",
  "beagle",
  "bloodhound",
  "cavalier-king-charles-spaniel",
  "chiweenie",
  "cavapoo",
  "cockapoo",
  "cocker-spaniel",
  "dachshund",
  "english-cocker-spaniel",
  "english-setter",
  "english-springer-spaniel",
  "flat-coated-retriever",
  "golden-retriever",
  "irish-setter",
  "labradoodle",
  "newfoundland",
]);

function mentions(text: string, ...needles: string[]): boolean {
  return needles.some((needle) => text.includes(needle));
}

function sizeBand(breed: Breed): SizeBand {
  const weight = breed.data.weightLbs.max;
  // Weight is the honest size for gear. Height alone would call a Greyhound a giant.
  if (weight >= 110) return "giant";
  if (weight >= 70) return "large";
  if (weight >= 35) return "medium";
  if (weight <= 12 || (breed.data.group === "toy" && weight <= 15)) return "toy";
  return "small";
}

function doubleCoatFromText(text: string): boolean {
  const cleaned = text
    .replace(/less than[^.]*undercoat/g, " ")
    .replace(/than a [^.]*undercoat/g, " ")
    .replace(/not a double[- ]coat/g, " ")
    .replace(/not find a double[- ]coat/g, " ")
    .replace(/double[- ]coat's worth/g, " ")
    .replace(/not a dense double/g, " ");
  return mentions(cleaned, "double coat", "double-coat", "undercoat");
}

function bandQuery(band: SizeBand): string {
  if (band === "toy") return "toy dog";
  if (band === "small") return "small dog";
  if (band === "medium") return "medium dog";
  if (band === "large") return "large dog";
  return "giant dog";
}

function buildProfile(breed: Breed): Profile {
  const data = breed.data;
  const text = `${data.healthNotes} ${breed.body ?? ""} ${data.temperament.join(" ")}`.toLowerCase();
  const doubleCoat = doubleCoatFromText(text);
  const curlyOrLong =
    data.groomingNeeds >= 4 ||
    mentions(text, "curly", "mats", "mat if", "feather", "furnishings", "long coat", "hair hangs");
  const shortCoat =
    data.groomingNeeds <= 2 &&
    !curlyOrLong &&
    mentions(text, "short", "smooth", "close", "sleek", "wipe");
  const bloatProne = mentions(text, "bloat");
  const foodMotivated =
    FOOD_MOTIVATED.has(breed.id) ||
    mentions(text, "food motivated", "food-loving", "measured meals", "finish its dinner");
  const brachy =
    BRACHY.has(breed.id) ||
    mentions(text, "flat face", "flat-faced", "pushed-in nose", "short muzzle");
  const wrinkly =
    WRINKLY.has(breed.id) ||
    mentions(text, "skin fold", "skin-fold", "face folds", "folds need", "wipe of the wrinkles");
  const earCare =
    EAR_CARE.has(breed.id) ||
    mentions(text, "ear infection", "long ears", "ears hold moisture", "ears need checking");
  const coldSensitive =
    COLD_SENSITIVE.has(breed.id) ||
    mentions(text, "feel the cold", "sweater", "coat in winter", "coat for winter", "little protection from cold");
  const longBack =
    LONG_BACK.has(breed.id) ||
    mentions(text, "intervertebral", "long back", "jumping off", "should not be doing stairs");
  const waterDog = WATER_DOG.has(breed.id);
  const sighthound = SIGHTHOUND.has(breed.id) || mentions(text, "sighthound");
  const heavyCoatHeat =
    mentions(text, "overheat", "holds heat") ||
    (doubleCoat && data.shedding === "heavy" && data.groomingNeeds >= 3);

  return {
    id: breed.id,
    name: data.name,
    size: data.size,
    band: sizeBand(breed),
    group: data.group,
    energy: data.energyLevel,
    grooming: data.groomingNeeds,
    shedding: data.shedding,
    text,
    brachy,
    wrinkly,
    sighthound,
    waterDog,
    coldSensitive,
    longBack,
    bloatProne,
    foodMotivated,
    earCare,
    curlyOrLong,
    doubleCoat,
    shortCoat,
    mats: mentions(text, "mat"),
    heavyCoatHeat,
  };
}

const CATALOG: CatalogItem[] = [
  {
    id: "harness",
    grooming: false,
    title: (p) =>
      p.band === "giant" ? "Giant-breed harness" : `${capitalize(bandQuery(p.band))} harness`,
    query: (p) => `${bandQuery(p.band)} harness`,
    reason: (p) =>
      p.brachy
        ? `A harness keeps leash pressure off ${withArticle(p.name)}'s airway, which a collar can crowd.`
        : p.longBack
          ? `A well-fitted harness spreads the load on ${withArticle(p.name)} without pressing on the neck or the long back.`
          : p.band === "giant" || p.band === "large"
            ? `A sturdy ${bandQuery(p.band)} harness gives you a safer hold on a strong ${p.name} than a collar alone.`
            : `A ${bandQuery(p.band)} harness fits ${withArticle(p.name)} more kindly than a collar on a small neck.`,
    score: (p) => {
      let score = 42;
      if (p.brachy) score += 38;
      if (p.longBack) score += 18;
      if (p.band === "toy" || p.band === "small") score += 12;
      if (p.band === "giant") score += 10;
      if (p.energy >= 4) score += 6;
      return score;
    },
  },
  {
    id: "slicker",
    grooming: true,
    title: () => "Slicker brush",
    query: () => "dog slicker brush",
    reason: (p) =>
      p.shedding === "low"
        ? `A slicker brush lifts the coat ${withArticle(p.name)} keeps instead of shedding, before it mats against the skin.`
        : `A slicker brush gets through ${withArticle(p.name)}'s coat and helps lift loose hair during a heavier shed.`,
    score: (p) => {
      if (p.grooming <= 2 && !p.mats) return 0;
      if (p.grooming >= 5) return 86;
      if (p.grooming >= 4) return 78;
      if (p.grooming === 3 && (p.doubleCoat || p.mats || p.curlyOrLong)) return 58;
      return 0;
    },
  },
  {
    id: "comb",
    grooming: true,
    title: () => "Steel detangling comb",
    query: () => "dog detangling comb",
    reason: (p) =>
      `A steel comb finds the knots a brush can skip, especially behind the ears and in the longer hair of ${withArticle(p.name)}.`,
    score: (p) => {
      if (p.grooming <= 2 && !p.mats) return 0;
      if (p.grooming >= 5) return 87;
      if (p.grooming >= 4 && (p.mats || p.curlyOrLong || p.shedding === "low")) return 72;
      if (p.mats && p.grooming >= 3) return 54;
      return 0;
    },
  },
  {
    id: "undercoat-rake",
    grooming: true,
    title: () => "Undercoat rake",
    query: () => "dog undercoat rake",
    reason: (p) =>
      `An undercoat rake reaches the dense coat ${withArticle(p.name)} blows, so loose hair comes out in the yard instead of on the sofa.`,
    score: (p) => {
      if (p.shedding === "low") return 0;
      if (p.shortCoat && p.grooming <= 2) return 0;
      if (!p.doubleCoat && !(p.shedding === "heavy" && p.grooming >= 3)) return 0;
      if (p.shedding === "heavy" && p.grooming >= 3) return 88;
      if (p.shedding === "heavy") return 64;
      if (p.doubleCoat && p.grooming >= 3) return 60;
      return 0;
    },
  },
  {
    id: "grooming-mitt",
    grooming: true,
    title: () => "Rubber grooming mitt",
    query: () => "dog grooming mitt",
    reason: (p) =>
      `A rubber mitt loosens the short hair ${withArticle(p.name)} leaves on clothes and floors, without a heavy grooming session.`,
    score: (p) => {
      if (p.grooming >= 4) return 0;
      if (p.shortCoat && p.shedding === "heavy") return 70;
      if (p.shortCoat) return 62;
      if (p.grooming <= 2 && p.shedding !== "low") return 48;
      return 0;
    },
  },
  {
    id: "orthopedic-bed",
    grooming: false,
    title: (p) => `Orthopedic ${bandQuery(p.band)} bed`,
    query: (p) => `orthopedic ${bandQuery(p.band)} bed`,
    reason: (p) =>
      p.band === "giant" || p.band === "large"
        ? `An orthopedic bed supports the joints of ${withArticle(p.name)}, which carry more weight than a typical sofa cushion is built for.`
        : `An orthopedic bed gives ${withArticle(p.name)} a supportive place to sleep, which matters for small joints and older dogs.`,
    score: (p) => {
      let score = 34;
      if (p.band === "giant") score += 32;
      else if (p.band === "large") score += 18;
      if (mentions(p.text, "hip", "elbow", "joint", "knee")) score += 10;
      if (p.energy <= 2) score += 8;
      if (p.sighthound) score += 12;
      return score;
    },
  },
  {
    id: "crate",
    grooming: false,
    title: (p) => `${capitalize(bandQuery(p.band))} crate`,
    query: (p) => `${bandQuery(p.band)} crate`,
    reason: (p) =>
      `A crate sized for ${withArticle(bandQuery(p.band))} gives ${withArticle(p.name)} a den for rest, travel, and house training.`,
    score: (p) => 26 + (p.energy >= 4 ? 6 : 0),
  },
  {
    id: "puzzle",
    grooming: false,
    title: () => "Puzzle toy or snuffle mat",
    query: (p) =>
      p.band === "toy" || p.band === "small"
        ? "dog puzzle toy small"
        : "dog puzzle toy snuffle mat",
    reason: (p) =>
      p.group === "hound"
        ? `A snuffle mat or puzzle lets ${withArticle(p.name)} use its nose, which tires the mind when a walk has to stay short.`
        : `A puzzle toy or snuffle mat gives ${withArticle(p.name)} a job, so high energy does not turn into chewed furniture.`,
    score: (p) => {
      let score = 18;
      if (p.energy >= 5) score += 50;
      else if (p.energy >= 4) score += 38;
      else if (p.energy === 3) score += 10;
      if (p.group === "herding" || p.group === "working" || p.group === "sporting") score += 12;
      if (p.group === "hound") score += 16;
      if (p.group === "terrier") score += 8;
      return score;
    },
  },
  {
    id: "chew",
    grooming: false,
    title: (p) => `Durable ${bandQuery(p.band)} chew toy`,
    query: (p) => `durable chew toy for ${bandQuery(p.band)}s`,
    reason: (p) =>
      `A durable chew toy gives ${withArticle(p.name)} something legal to work on when energy or boredom needs an outlet.`,
    score: (p) => {
      let score = 16;
      if (p.energy >= 5) score += 28;
      else if (p.energy >= 4) score += 20;
      if (p.group === "terrier" || p.group === "working") score += 12;
      if (p.band === "large" || p.band === "giant") score += 8;
      return score;
    },
  },
  {
    id: "slow-feeder",
    grooming: false,
    title: () => "Slow-feeder bowl",
    query: (p) =>
      p.band === "giant" || p.band === "large"
        ? "slow feeder dog bowl large"
        : "slow feeder dog bowl",
    reason: (p) =>
      p.bloatProne
        ? `A slow-feeder bowl stretches mealtime for ${withArticle(p.name)}, a breed where gulping and bloat are worth taking seriously.`
        : `A slow-feeder bowl keeps a food-motivated ${p.name} from inhaling dinner and asking for more.`,
    score: (p) => {
      let score = 8;
      if (p.bloatProne) score += 70;
      if (p.foodMotivated) score += 60;
      if (p.energy >= 5) score += 6;
      return score;
    },
  },
  {
    id: "cooling-mat",
    grooming: false,
    title: () => "Cooling mat",
    query: () => "dog cooling mat",
    reason: (p) =>
      p.brachy
        ? `A cooling mat helps a flat-faced ${p.name} stay comfortable, because this breed overheats faster than a long-nosed dog.`
        : `A cooling mat gives ${withArticle(p.name)} a cooler place to rest when a heavy coat or warm weather makes heat the harder problem.`,
    score: (p) => {
      let score = 0;
      if (p.brachy) score += 76;
      if (p.heavyCoatHeat) score += 28;
      if (p.brachy && mentions(p.text, "overheat", "heat", "cool air")) score += 8;
      return score;
    },
  },
  {
    id: "sweater",
    grooming: false,
    title: (p) => `${capitalize(bandQuery(p.band))} sweater`,
    query: (p) => `${bandQuery(p.band)} sweater coat`,
    reason: (p) =>
      `A sweater or winter coat keeps a thin-coated ${p.name} comfortable, because this breed feels the cold quickly.`,
    score: (p) => (p.coldSensitive ? 90 : 0),
  },
  {
    id: "ramp",
    grooming: false,
    title: (p) =>
      p.band === "giant" || p.band === "large" ? "Dog car ramp" : "Pet stairs or ramp",
    query: (p) =>
      p.band === "giant" || p.band === "large" ? "dog car ramp large" : "dog stairs ramp",
    reason: (p) =>
      p.longBack
        ? `Pet stairs or a ramp spare ${withArticle(p.name)} the jumps that are hard on a long back.`
        : p.band === "giant"
          ? `A ramp helps a giant ${p.name} get into the car or onto a favorite spot without a jarring leap.`
          : `Pet stairs or a ramp help ${withArticle(p.name)} reach the sofa or bed without a jump that is hard on small joints.`,
    score: (p) => {
      let score = 10;
      if (p.longBack) score += 72;
      if (p.band === "giant") score += 22;
      if (p.brachy && mentions(p.text, "spinal", "back")) score += 20;
      if (mentions(p.text, "kneecap", "patella", "broken legs")) score += 12;
      return score;
    },
  },
  {
    id: "martingale",
    grooming: false,
    title: () => "Martingale collar",
    query: (p) => `${bandQuery(p.band)} martingale collar`,
    reason: (p) =>
      `A martingale collar stays on ${withArticle(p.name)}'s narrow head, which can slip a regular collar when the dog backs up.`,
    score: (p) => (p.sighthound ? 91 : 0),
  },
  {
    id: "life-jacket",
    grooming: false,
    title: (p) => `${capitalize(bandQuery(p.band))} life jacket`,
    query: (p) => `${bandQuery(p.band)} life jacket`,
    reason: (p) =>
      `A life jacket is sensible for ${withArticle(p.name)} around docks, boats, or open water, even for a breed that likes to swim.`,
    score: (p) => (p.waterDog ? 82 : 0),
  },
  {
    id: "ear-cleaner",
    grooming: false,
    title: () => "Dog ear cleaner",
    query: () => "dog ear cleaner",
    reason: (p) =>
      `An ear cleaner helps keep ${withArticle(p.name)}'s ears dry and clear, which matters when hair or long flaps trap moisture.`,
    score: (p) => (p.earCare ? 68 : 0),
  },
  {
    id: "face-wipes",
    grooming: false,
    title: () => "Face and wrinkle wipes",
    query: () => "dog wrinkle wipes",
    reason: (p) =>
      p.brachy
        ? `Face wipes keep ${withArticle(p.name)}'s folds and eye corners dry, which is the grooming that actually protects the skin.`
        : `Face and wrinkle wipes help ${withArticle(p.name)} stay clean in the folds that a bath often misses.`,
    score: (p) => {
      if (p.wrinkly || p.brachy) return 74;
      if (mentions(p.text, "tear stain")) return 50;
      return 0;
    },
  },
  {
    id: "long-line",
    grooming: false,
    title: () => "Long training line",
    query: () => "dog long training line",
    reason: (p) =>
      p.sighthound || p.group === "hound"
        ? `A long line lets ${withArticle(p.name)} sniff or sprint in a safe arc while you keep hold of a dog that may ignore recall.`
        : `A long line gives a high-drive ${p.name} room to work without trusting an unfinished recall.`,
    score: (p) => {
      let score = 12;
      if (p.sighthound) score += 36;
      if (p.group === "hound") score += 28;
      if (p.energy >= 5) score += 18;
      if (mentions(p.text, "off leash", "recall", "long line")) score += 16;
      return score;
    },
  },
  {
    id: "treat-pouch",
    grooming: false,
    title: () => "Treat pouch",
    query: () => "dog training treat pouch",
    reason: (p) =>
      `A treat pouch keeps rewards on you, which helps ${withArticle(p.name)} learn manners in short, cheerful sessions.`,
    score: (p) => {
      let score = 20;
      if (p.energy >= 4) score += 10;
      if (p.group === "sporting" || p.group === "herding") score += 8;
      if (mentions(p.text, "trainable", "eager to please")) score += 10;
      return score;
    },
  },
  {
    id: "hair-vacuum",
    grooming: false,
    title: () => "Pet-hair vacuum",
    query: () => "pet hair vacuum",
    reason: (p) =>
      `A vacuum that handles pet hair keeps up with ${withArticle(p.name)}'s shed, especially when the undercoat lets go.`,
    score: (p) => {
      if (p.shedding === "low") return 0;
      if (p.shedding === "heavy") return 46;
      return 22;
    },
  },
];

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** "a" or "an" for the first word of a breed name or similar phrase. */
export function indefiniteArticle(name: string): "a" | "an" {
  const word = (name.trim().split(/\s+/)[0] ?? "").toLowerCase();
  // Vowel letters that start with a consonant sound: "a unicorn", "a European".
  if (/^(uni([^n]|$)|use|usual|euro|once?\b)/.test(word)) return "a";
  // Silent h: "an hour". Havanese has a sounded H, so it stays "a Havanese".
  if (/^(hour|honest|honor|honour|heir)/.test(word)) return "an";
  if (/^[aeiou]/.test(word)) return "an";
  return "a";
}

export function withArticle(name: string): string {
  return `${indefiniteArticle(name)} ${name}`;
}

function rankedItems(profile: Profile): CatalogItem[] {
  return CATALOG.map((item, index) => ({ item, index, score: item.score(profile) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((entry) => entry.item);
}

/** Three distinct, trait-matched gear picks for one breed. */
export function helpfulGearFor(breed: Breed): GearPick[] {
  const profile = buildProfile(breed);
  const picks: CatalogItem[] = [];
  let groomingCount = 0;

  for (const item of rankedItems(profile)) {
    if (picks.length >= HELPFUL_GEAR_COUNT) break;
    if (item.grooming && groomingCount >= 2) continue;
    picks.push(item);
    if (item.grooming) groomingCount += 1;
  }

  if (picks.length < HELPFUL_GEAR_COUNT) {
    throw new Error(
      `${breed.id} matched only ${picks.length} gear items. Every breed page needs ${HELPFUL_GEAR_COUNT}.`,
    );
  }

  return picks.map((item) => ({
    id: item.id,
    title: item.title(profile),
    reason: item.reason(profile),
    href: amazonSearchUrl(item.query(profile)),
  }));
}

export function helpfulGearHeading(breedName: string): string {
  return `Helpful gear for the ${breedName}`;
}

/**
 * Three gear picks for a comparison page. Shared needs come first, then
 * each breed's remaining picks, so the list stays useful for both dogs.
 */
export function helpfulGearForPair(breedA: Breed, breedB: Breed): GearPick[] {
  const picksA = helpfulGearFor(breedA);
  const picksB = helpfulGearFor(breedB);
  const byIdB = new Map(picksB.map((pick) => [pick.id, pick]));
  const merged: GearPick[] = [];
  const seen = new Set<string>();

  const add = (pick: GearPick, reason = pick.reason) => {
    if (seen.has(pick.id) || merged.length >= HELPFUL_GEAR_COUNT) return;
    seen.add(pick.id);
    merged.push({ ...pick, reason });
  };

  for (const pick of picksA) {
    if (!byIdB.has(pick.id)) continue;
    add(
      pick,
      `Useful for ${withArticle(breedA.data.name)} or ${withArticle(breedB.data.name)}. ${pick.reason}`,
    );
  }
  for (const pick of picksA) add(pick);
  for (const pick of picksB) add(pick);

  if (merged.length < HELPFUL_GEAR_COUNT) {
    throw new Error(
      `${breedA.id} vs ${breedB.id} matched only ${merged.length} gear items.`,
    );
  }

  return merged;
}
