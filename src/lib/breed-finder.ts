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
  imagePosition: string;
  size: "small" | "medium" | "large";
  sizeLabel: string;
  energy: number;
  shedding: "low" | "moderate" | "heavy";
  sheddingLabel: string;
  grooming: number;
  goodWithKids: boolean;
  group: string;
  kind: "purebred" | "mix";
};

export type Match = {
  breed: QuizBreed;
  why: string;
  caveat: string;
};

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

// Guarding breeds, the Chow, and the Belgian Malinois. The Malinois is
// herding on paper and a protection dog in practice, so a first home is a poor fit.
// A Great Pyrenees is gentle with its family and still a livestock guardian
// that barks the night shift, so the same caveat applies.
function isPoorFirstDog(breed: QuizBreed): boolean {
  return (
    (breed.group === "working" && !breed.goodWithKids) ||
    breed.id === "chow-chow" ||
    breed.id === "belgian-malinois" ||
    breed.id === "great-pyrenees"
  );
}

function explain(breed: QuizBreed, answers: Answers): { why: string; caveat: string } {
  const fits: string[] = [];

  if (answers.size !== "any") fits.push("the size you selected");

  const energy = energyScore(breed.energy, answers.energy);
  if (energy === 3) fits.push("the exercise you can offer");

  const shed = shedScore(breed.shedding, answers.shedding);
  if (shed === 3) fits.push("a shedding level that matches your preference");

  const space = spaceScore(breed, answers.space);
  if (space === 3) fits.push("the space you described");

  const experience = experienceScore(breed, answers.experience);
  if (answers.experience === "first" && experience !== null && experience >= 2) {
    fits.push("a first home or an easygoing one");
  } else if (answers.experience === "experienced" && experience === 3) {
    fits.push("an owner comfortable with a more demanding dog");
  }

  const why = fits.length
    ? `This breed matches ${joinAnd(fits)}.`
    : "This is one of the closer matches, even where a preference does not fully align.";

  const notes: string[] = [];
  if (answers.experience === "first" && isPoorFirstDog(breed)) {
    notes.push("A better fit after you have already lived with a dog.");
  }
  if (
    (answers.shedding === "low" && breed.shedding !== "low") ||
    (answers.shedding === "moderate" && breed.shedding === "heavy")
  ) {
    notes.push(`Shedding is ${breed.sheddingLabel.toLowerCase()}, not ${answers.shedding}.`);
  }
  if (answers.space === "apartment" && (breed.size === "large" || breed.energy >= 5)) {
    notes.push("A large or high-drive dog is a tight fit in an apartment.");
  } else if (answers.energy === "low" && breed.energy >= 4) {
    notes.push("This breed wants a longer outing than a short daily walk.");
  }
  if (answers.experience === "first" && !breed.goodWithKids && !isPoorFirstDog(breed)) {
    notes.push("Often a better fit with older children, and with someone who has already lived with a dog.");
  } else if (!breed.goodWithKids && answers.experience === "any") {
    notes.push("Usually a better match for older children than for toddlers.");
  }
  if (answers.shedding === "low" && breed.shedding === "low" && breed.grooming >= 4) {
    notes.push("Sheds less than most, and the coat still needs regular grooming.");
  }
  if (breed.kind === "mix") {
    notes.unshift(
      breed.shedding === "low"
        ? "A mixed breed. Coat and shedding vary, and low shedding is not guaranteed."
        : "A mixed breed. Coat and temperament vary more than the name suggests.",
    );
  }

  return { why, caveat: notes.slice(0, 2).join(" ") };
}

function narrow(pool: QuizBreed[], keep: (breed: QuizBreed) => boolean): QuizBreed[] {
  const next = pool.filter(keep);
  return next.length > 0 ? next : pool;
}

export function rankBreeds(breeds: QuizBreed[], answers: Answers): Match[] {
  // Size is a hard filter. The other answers drop clear contradictions when a
  // better match is still in the pool, and fall back only when nothing else is left.
  let pool = answers.size === "any" ? breeds : breeds.filter((breed) => breed.size === answers.size);

  if (answers.energy === "low") pool = narrow(pool, (breed) => breed.energy <= 3);
  else if (answers.energy === "high") pool = narrow(pool, (breed) => breed.energy >= 4);

  if (answers.space === "apartment") {
    pool = narrow(pool, (breed) => breed.size !== "large" && breed.energy < 5);
  } else if (answers.space === "small-yard") {
    pool = narrow(pool, (breed) => !(breed.size === "large" && breed.energy >= 5));
  }

  // Drop guarding breeds for a first home before shedding, so a coat preference
  // cannot become the reason a Fila or Cane Corso is the only dog left.
  if (answers.experience === "first") {
    pool = narrow(pool, (breed) => !isPoorFirstDog(breed));
  }

  if (answers.shedding === "low") {
    const lows = pool.filter((breed) => breed.shedding === "low");
    const moderate = pool.filter((breed) => breed.shedding === "moderate");
    if (lows.length >= 5) pool = lows;
    else if (lows.length + moderate.length > 0) pool = [...lows, ...moderate];
  } else if (answers.shedding === "moderate") {
    pool = narrow(pool, (breed) => breed.shedding !== "heavy");
  }

  return pool
    .map((breed) => {
      const parts = [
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
