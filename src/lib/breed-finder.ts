// Scores every breed from the collection against the quiz answers.
// New breeds are included automatically because the page passes the whole collection in.

export type Space = "apartment" | "small-yard" | "large-yard" | "any";
export type EnergyPref = "low" | "moderate" | "high" | "any";
export type SizePref = "small" | "medium" | "large" | "any";
export type ShedPref = "low" | "moderate" | "heavy" | "any";
export type ExperiencePref = "first" | "experienced" | "any";

export type Answers = {
  space: Space;
  energy: EnergyPref;
  size: SizePref;
  shedding: ShedPref;
  experience: ExperiencePref;
};

export type QuizBreed = {
  id: string;
  name: string;
  href: string;
  image: string;
  imageAlt: string;
  size: "small" | "medium" | "large";
  sizeLabel: string;
  energy: number;
  shedding: "low" | "moderate" | "heavy";
  sheddingLabel: string;
  grooming: number;
  goodWithKids: boolean;
  group: string;
};

export type Match = {
  breed: QuizBreed;
  why: string;
  caveat: string;
};

const SIZE_ORDER = { small: 0, medium: 1, large: 2 } as const;

function sizeScore(size: QuizBreed["size"], pref: SizePref): number | null {
  if (pref === "any") return null;
  const gap = Math.abs(SIZE_ORDER[size] - SIZE_ORDER[pref]);
  if (gap === 0) return 3;
  if (gap === 1) return 1;
  return 0;
}

function energyScore(level: number, pref: EnergyPref): number | null {
  if (pref === "any") return null;
  if (pref === "low") return level <= 2 ? 3 : level === 3 ? 1 : 0;
  if (pref === "moderate") return level === 3 || level === 4 ? 3 : 1;
  return level >= 4 ? 3 : level === 3 ? 1 : 0;
}

function shedScore(shedding: QuizBreed["shedding"], pref: ShedPref): number | null {
  if (pref === "any") return null;
  if (pref === "heavy") return 3;
  if (pref === "moderate") return shedding === "heavy" ? 1 : 3;
  if (shedding === "low") return 3;
  if (shedding === "moderate") return 1;
  return 0;
}

function spaceScore(breed: QuizBreed, pref: Space): number | null {
  if (pref === "any") return null;
  if (pref === "large-yard") return breed.energy >= 4 ? 3 : 2;
  if (pref === "small-yard") {
    if (breed.energy >= 5 && breed.size === "large") return 0;
    if (breed.energy >= 5) return 1;
    if (breed.size === "large" && breed.energy >= 4) return 1;
    return 3;
  }
  if (breed.size === "large" || breed.energy >= 5) return 0;
  if (breed.size === "small" && breed.energy <= 3) return 3;
  if (breed.energy <= 3) return 2;
  return 1;
}

function experienceScore(breed: QuizBreed, pref: ExperiencePref): number | null {
  if (pref === "any") return null;
  const demanding = breed.group === "working" || breed.group === "herding" || !breed.goodWithKids;
  if (pref === "experienced") return demanding ? 3 : 2;
  if (!breed.goodWithKids) return 0;
  if (breed.group === "working" && breed.energy >= 4) return 1;
  if (breed.energy >= 5) return 2;
  return 3;
}

function joinAnd(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

function explain(breed: QuizBreed, answers: Answers): { why: string; caveat: string } {
  const fits: string[] = [];
  const misses: string[] = [];

  const size = sizeScore(breed.size, answers.size);
  if (size === 3) fits.push("the size you picked");
  else if (size === 0) misses.push("a different size than you picked");

  const energy = energyScore(breed.energy, answers.energy);
  if (energy === 3) fits.push("the exercise you can offer");
  else if (energy === 0) misses.push("a different energy level than you picked");

  const shed = shedScore(breed.shedding, answers.shedding);
  if (shed === 3) fits.push("shedding you said you can live with");
  else if (shed === 0) misses.push("more shedding than you wanted");

  const space = spaceScore(breed, answers.space);
  if (space === 3) fits.push("the space you described");
  else if (space === 0) misses.push("the space you described");

  const experience = experienceScore(breed, answers.experience);
  if (answers.experience === "first" && experience !== null && experience >= 2) {
    fits.push("a first or easygoing home");
  } else if (answers.experience === "first" && experience === 0) {
    misses.push("a first or easygoing home");
  } else if (answers.experience === "experienced" && experience === 3) {
    fits.push("an owner who's fine with a more demanding dog");
  }

  const why = fits.length
    ? `Lines up on ${joinAnd(fits)}.`
    : "Closer than the rest of the list, even where a preference doesn't match.";

  let caveat = "";
  if (answers.shedding === "low" && breed.shedding === "low" && breed.grooming >= 4) {
    caveat = "Sheds less than most, and the coat still needs regular grooming.";
  } else if (answers.space === "apartment" && (breed.size === "large" || breed.energy >= 5)) {
    caveat = "A large or high-drive dog is a tight fit in an apartment.";
  } else if (answers.energy === "low" && breed.energy >= 4) {
    caveat = "Wants a longer outing than a short daily walk.";
  } else if (answers.experience === "first" && !breed.goodWithKids) {
    caveat = "Often better with older kids, and with someone who has already had a dog.";
  } else if (answers.shedding === "low" && breed.shedding !== "low") {
    caveat = `Shedding is ${breed.sheddingLabel.toLowerCase()}, not low.`;
  } else if (!breed.goodWithKids && answers.experience !== "experienced") {
    caveat = "Better with older kids than with toddlers.";
  }

  return { why, caveat };
}

export function rankBreeds(breeds: QuizBreed[], answers: Answers): Match[] {
  return breeds
    .map((breed) => {
      const parts = [
        sizeScore(breed.size, answers.size),
        energyScore(breed.energy, answers.energy),
        shedScore(breed.shedding, answers.shedding),
        spaceScore(breed, answers.space),
        experienceScore(breed, answers.experience),
      ].filter((score): score is number => score !== null);
      const total = parts.reduce((sum, score) => sum + score, 0);
      return { breed, total, ...explain(breed, answers) };
    })
    .sort((a, b) => b.total - a.total || a.breed.name.localeCompare(b.breed.name))
    .slice(0, 5)
    .map(({ breed, why, caveat }) => ({ breed, why, caveat }));
}
