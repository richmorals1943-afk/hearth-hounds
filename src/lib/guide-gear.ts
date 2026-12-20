// Tailored gear picks for each Best Breeds For… guide.
//
// Three items per guide, chosen for that page's reader rather than for one
// breed. Links are Amazon searches, so a discontinued product does not break
// the page. The callout itself is GearPicks.astro.

import { amazonSearchUrl } from "./affiliate";
import type { GearPick } from "./gear";
import { guides } from "./guides";

export const GUIDE_GEAR_COUNT = 3;

type GuideGearItem = {
  id: string;
  title: string;
  reason: string;
  query: string;
};

type GuideGearSection = {
  heading: string;
  lede: string;
  items: [GuideGearItem, GuideGearItem, GuideGearItem];
};

export type GuideGear = {
  heading: string;
  lede: string;
  picks: GearPick[];
};

const GUIDE_GEAR: Record<string, GuideGearSection> = {
  "best-family-dogs": {
    heading: "Helpful gear for a family dog",
    lede: "Three practical picks for a house with children: something legal to chew, rewards you can reach, and a bed that survives the wash.",
    items: [
      {
        id: "chew",
        title: "Durable chew toy",
        reason:
          "A sturdy chew gives a family dog a legal job when the kids are busy and the furniture starts to look interesting.",
        query: "durable dog chew toy",
      },
      {
        id: "treat-pouch",
        title: "Training treat pouch",
        reason:
          "A treat pouch keeps rewards on an adult, so manners get practiced in short sessions instead of when someone remembers the bag.",
        query: "dog training treat pouch",
      },
      {
        id: "washable-bed",
        title: "Machine-washable dog bed",
        reason:
          "A washable bed is easier to keep in a busy house, where muddy paws, snacks, and nap time all land in the same spot.",
        query: "machine washable dog bed",
      },
    ],
  },
  "best-apartment-dogs": {
    heading: "Helpful gear for an apartment dog",
    lede: "Three practical picks for a smaller home, a shared wall, and walks that start in a hallway.",
    items: [
      {
        id: "lick-mat",
        title: "Quiet lick mat",
        reason:
          "A lick mat keeps a dog busy indoors without a bouncing toy, which matters when the neighbors share a wall.",
        query: "dog lick mat",
      },
      {
        id: "playpen",
        title: "Indoor crate or playpen",
        reason:
          "A crate or playpen gives an apartment dog a den and a boundary when the floor plan has no spare room.",
        query: "dog crate playpen indoor",
      },
      {
        id: "leash-bags",
        title: "Compact leash and waste bags",
        reason:
          "A compact leash and a bag dispenser cover the short walks that start at the elevator, not at a backyard gate.",
        query: "dog leash waste bag dispenser",
      },
    ],
  },
  "low-shedding-dog-breeds": {
    heading: "Helpful gear for a low-shedding coat",
    lede: "Three practical picks for coats that hang on instead of blowing out, and still mat if nobody brushes them.",
    items: [
      {
        id: "slicker",
        title: "Curved slicker brush",
        reason:
          "A curved slicker lifts the hair a low-shedding coat keeps, before it mats against the skin and the tidy floor becomes a grooming bill.",
        query: "curved slicker brush for dogs",
      },
      {
        id: "comb",
        title: "Steel detangling comb",
        reason:
          "A steel comb finds the knots a brush can skip, especially behind the ears and in the longer furnishings.",
        query: "steel greyhound comb for dogs",
      },
      {
        id: "conditioner",
        title: "Conditioning spray",
        reason:
          "A light conditioning spray helps a comb move through hair that tangles more than it sheds.",
        query: "dog detangling conditioning spray",
      },
    ],
  },
  "best-hypoallergenic-dogs": {
    heading: "Helpful gear for a lower-allergen home",
    lede: "Three practical picks for a household that is trialing a lower-shed dog. None of them makes a breed hypoallergenic.",
    items: [
      {
        id: "slicker",
        title: "Curved slicker brush",
        reason:
          "A curved slicker lifts loose hair and dander from a coat that holds onto them, which is the grooming that actually cuts what lands in the room.",
        query: "curved slicker brush for dogs",
      },
      {
        id: "comb",
        title: "Steel detangling comb",
        reason:
          "A steel comb finishes the coat after the brush, so mats do not trap dander against the skin.",
        query: "steel greyhound comb for dogs",
      },
      {
        id: "hepa-vacuum",
        title: "HEPA pet vacuum",
        reason:
          "A vacuum with a fine filter helps with the hair and dander that still reach hard floors, even when the dog sheds less.",
        query: "hepa vacuum for pet hair",
      },
    ],
  },
  "best-dogs-for-first-time-owners": {
    heading: "Helpful gear for a first dog",
    lede: "Three practical picks for a household that is still learning: a den, rewards you can reach, and something legal to chew.",
    items: [
      {
        id: "crate",
        title: "Puppy starter crate",
        reason:
          "A crate gives a first dog a den for rest and house training, which is kinder than hoping a new owner never looks away.",
        query: "dog crate for house training",
      },
      {
        id: "treat-pouch",
        title: "Training treat pouch",
        reason:
          "A treat pouch keeps rewards on you, so a first-time trainer can mark the good moment instead of hunting for a bag.",
        query: "dog training treat pouch",
      },
      {
        id: "chew",
        title: "Durable chew toy",
        reason:
          "A durable chew gives a new dog something legal to work on while the household learns what chewing actually looks like.",
        query: "durable dog chew toy",
      },
    ],
  },
  "best-small-dogs": {
    heading: "Helpful gear for a small dog",
    lede: "Three practical picks for a dog that is easy to lift and easy to injure: a kinder walk, a safer jump, and a den that fits the body.",
    items: [
      {
        id: "harness",
        title: "Small-dog harness",
        reason:
          "A small-dog harness keeps leash pressure off a tiny neck, which a collar can crowd on a Chihuahua, a Maltese, or a Toy Poodle.",
        query: "small dog harness",
      },
      {
        id: "stairs",
        title: "Pet stairs or ramp",
        reason:
          "Pet stairs spare a small dog the sofa and bed jumps that are hard on little joints and long backs.",
        query: "dog stairs for small dogs",
      },
      {
        id: "crate",
        title: "Small-dog crate",
        reason:
          "A crate sized for a small dog is a den and a travel box, not a leftover giant-breed kennel with too much empty floor.",
        query: "small dog crate",
      },
    ],
  },
  "low-energy-dog-breeds": {
    heading: "Helpful gear for a calmer dog",
    lede: "Three practical picks for dogs that live on shorter outings, including the flat faces and heavy bodies that make heat and joints the real limits.",
    items: [
      {
        id: "cooling-mat",
        title: "Cooling mat",
        reason:
          "A cooling mat helps a short-muzzled or heavy-coated dog rest comfortably, because several of the calmest breeds overheat faster than they look.",
        query: "dog cooling mat",
      },
      {
        id: "orthopedic-bed",
        title: "Orthopedic dog bed",
        reason:
          "An orthopedic bed supports a dog that naps a lot, from a small companion to a giant that leans on every cushion.",
        query: "orthopedic dog bed",
      },
      {
        id: "slow-feeder",
        title: "Slow-feeder bowl",
        reason:
          "A slow-feeder bowl stretches mealtime for a food-loving couch dog, and it is worth using when gulping is a real concern.",
        query: "slow feeder dog bowl",
      },
    ],
  },
  "best-dogs-for-seniors": {
    heading: "Helpful gear for a senior household",
    lede: "Three practical picks for an older adult: a kinder walk, a supportive bed, and a bowl that is easier on the back.",
    items: [
      {
        id: "step-in-harness",
        title: "Step-in comfort harness",
        reason:
          "A step-in harness is easier to put on than a fiddly buckle set, and it keeps leash pressure off a small or short-faced dog.",
        query: "step in dog harness",
      },
      {
        id: "orthopedic-bed",
        title: "Orthopedic dog bed",
        reason:
          "An orthopedic bed gives a companion dog a supportive place to sleep, which matters when the household is built around shorter days.",
        query: "orthopedic dog bed",
      },
      {
        id: "raised-bowl",
        title: "Raised dog bowl",
        reason:
          "A raised bowl is easier on an older person's back, and it can be kinder on a dog that should not have to crouch as far to eat.",
        query: "raised dog bowl stand",
      },
    ],
  },
  "best-guard-dogs": {
    heading: "Helpful gear for a guardian breed",
    lede: "Three practical picks for a strong, alert dog: a safer hold, room to train without trusting recall, and a crate that can actually contain the body.",
    items: [
      {
        id: "harness",
        title: "Sturdy no-pull harness",
        reason:
          "A sturdy harness gives you a safer hold on a large guardian than a collar alone, especially while manners are still unfinished.",
        query: "large dog no pull harness",
      },
      {
        id: "long-line",
        title: "Long training line",
        reason:
          "A long line lets a high-drive dog work in a safe arc without trusting an unfinished recall around strangers or stock.",
        query: "dog long training line",
      },
      {
        id: "crate",
        title: "Heavy-duty crate",
        reason:
          "A crate built for a large, strong dog is a management tool, not a substitute for the socialization these breeds still need.",
        query: "heavy duty large dog crate",
      },
    ],
  },
  "best-dogs-for-active-owners": {
    heading: "Helpful gear for an active dog",
    lede: "Three practical picks for a dog that wants a job: a safer hold, a mind that still works indoors, and something legal to chew.",
    items: [
      {
        id: "harness",
        title: "No-pull harness",
        reason:
          "A no-pull harness gives you a safer hold on a herding dog, a Husky, or a retriever that still thinks the walk is a job.",
        query: "no pull dog harness",
      },
      {
        id: "puzzle",
        title: "Puzzle toy or snuffle mat",
        reason:
          "A puzzle or snuffle mat gives a busy dog a job when the outing is done, so leftover energy does not become chewed furniture.",
        query: "dog puzzle toy snuffle mat",
      },
      {
        id: "chew",
        title: "Durable chew toy",
        reason:
          "A durable chew is the indoor outlet for a dog that will invent a project if nobody scheduled one.",
        query: "durable chew toy for large dogs",
      },
    ],
  },
  "best-dogs-for-runners-and-hikers": {
    heading: "Helpful gear for miles on the trail",
    lede: "Three practical picks for a running or hiking partner: hands-free control, water you can carry, and a harness that shows up at dusk.",
    items: [
      {
        id: "running-leash",
        title: "Hands-free running leash",
        reason:
          "A hands-free leash keeps a running dog attached without wrapping a loop around your wrist on a long stride.",
        query: "hands free dog running leash",
      },
      {
        id: "water-bottle",
        title: "Collapsible travel water bottle",
        reason:
          "A collapsible bottle and cup mean the dog can drink on the trail, which matters because heat stops a run before enthusiasm does.",
        query: "collapsible dog water bottle travel",
      },
      {
        id: "reflective-harness",
        title: "Reflective no-pull harness",
        reason:
          "A reflective no-pull harness keeps leash pressure off the neck and makes the dog easier to see on an early or late outing.",
        query: "reflective no pull dog harness",
      },
    ],
  },
  "best-large-dog-breeds": {
    heading: "Helpful gear for a large dog",
    lede: "Three practical picks for a heavy body: a safer hold, a bed that can take the weight, and a ramp instead of a jarring leap.",
    items: [
      {
        id: "harness",
        title: "Large-dog harness",
        reason:
          "A large-dog harness gives you a safer hold on a Labrador, a Mastiff, or a Standard Poodle than a collar alone.",
        query: "large dog harness",
      },
      {
        id: "orthopedic-bed",
        title: "Orthopedic large-dog bed",
        reason:
          "An orthopedic bed supports joints that carry more weight than a typical sofa cushion is built for.",
        query: "orthopedic large dog bed",
      },
      {
        id: "car-ramp",
        title: "Dog car ramp",
        reason:
          "A ramp helps a large or giant dog get into the car without a leap that is hard on hips, elbows, and an aging back.",
        query: "dog car ramp large",
      },
    ],
  },
  "doodle-breeds-compared": {
    heading: "Helpful gear for a doodle coat",
    lede: "Three practical picks for a Poodle mix: the brush, the comb, and the ear care that a generation label does not replace.",
    items: [
      {
        id: "slicker",
        title: "Curved slicker brush",
        reason:
          "A curved slicker lifts a doodle coat that may curl, wave, or sit closer to the other parent, before it mats against the skin.",
        query: "curved slicker brush for dogs",
      },
      {
        id: "comb",
        title: "Steel detangling comb",
        reason:
          "A steel comb finds the knots a brush can skip, which is the daily work on a Goldendoodle, a Labradoodle, or a Maltipoo.",
        query: "steel greyhound comb for dogs",
      },
      {
        id: "ear-cleaner",
        title: "Dog ear cleaner",
        reason:
          "An ear cleaner helps keep floppy or hairy ears dry, which matters on a Cockapoo, a Cavapoo, and plenty of other doodles.",
        query: "dog ear cleaner",
      },
    ],
  },
  "quietest-dog-breeds": {
    heading: "Helpful gear for a quieter dog",
    lede: "Three practical picks for a household that wants less noise: a quiet indoor job, a den, and a chew that does not bounce off a shared wall.",
    items: [
      {
        id: "lick-mat",
        title: "Quiet lick mat",
        reason:
          "A lick mat keeps a dog busy indoors without a bouncing toy, which matters when the neighbors share a wall and the dog is already the quieter kind.",
        query: "dog lick mat",
      },
      {
        id: "crate",
        title: "Indoor crate or playpen",
        reason:
          "A crate or playpen gives a quieter dog a den, so rest happens in one place instead of pacing the hallway when someone is at the door.",
        query: "dog crate playpen indoor",
      },
      {
        id: "chew",
        title: "Durable chew toy",
        reason:
          "A durable chew gives a bored dog a legal job, because even a low-barking breed will invent a voice if the day was empty.",
        query: "durable dog chew toy",
      },
    ],
  },
  "best-dogs-for-hot-weather": {
    heading: "Helpful gear for a hot day",
    lede: "Three practical picks for warm weather: shade on the body, water you can carry, and a mat that helps a dog cool down after the walk.",
    items: [
      {
        id: "cooling-vest",
        title: "Dog cooling vest",
        reason:
          "A cooling vest helps on a warm walk, and it does not replace shade, water, or quitting before the dog volunteers to keep going.",
        query: "dog cooling vest",
      },
      {
        id: "water-bottle",
        title: "Collapsible travel water bottle",
        reason:
          "A collapsible bottle and cup mean the dog can drink on the walk, which matters because heat stops an outing before enthusiasm does.",
        query: "collapsible dog water bottle travel",
      },
      {
        id: "cooling-mat",
        title: "Cooling mat",
        reason:
          "A cooling mat gives a dog a cooler place to rest after the walk, including the short-coated breeds that still overheat if the day ran long.",
        query: "dog cooling mat",
      },
    ],
  },
  "easiest-dog-breeds-to-train": {
    heading: "Helpful gear for training",
    lede: "Three practical picks for a dog that learns quickly: a marker, rewards you can reach, and a line that keeps practice safe.",
    items: [
      {
        id: "clicker",
        title: "Dog training clicker",
        reason:
          "A clicker marks the good moment, so a quick learner hears the same signal instead of waiting for a treat that arrives late.",
        query: "dog training clicker",
      },
      {
        id: "treat-pouch",
        title: "Training treat pouch",
        reason:
          "A treat pouch keeps rewards on you, so a short lesson can happen when the dog offers the behavior instead of when someone finds the bag.",
        query: "dog training treat pouch",
      },
      {
        id: "long-line",
        title: "Long training line",
        reason:
          "A long line lets a bright dog practice a recall in a safe arc without trusting an unfinished come when something interesting moves.",
        query: "dog long training line",
      },
    ],
  },
  "best-dogs-for-kids-and-toddlers": {
    heading: "Helpful gear for a house with toddlers",
    lede: "Three practical picks for younger children: a retreat the dog can use, something legal to chew, and a bed that survives the wash.",
    items: [
      {
        id: "gate",
        title: "Pet gate",
        reason:
          "A pet gate gives a dog a room away from toddler traffic, which is kinder than hoping a two-year-old will remember to leave a sleeping dog alone.",
        query: "dog pet gate",
      },
      {
        id: "chew",
        title: "Durable chew toy",
        reason:
          "A sturdy chew gives a family dog a legal job when the kids are busy, so the furniture and the toddler's toys are not the project.",
        query: "durable dog chew toy",
      },
      {
        id: "washable-bed",
        title: "Machine-washable dog bed",
        reason:
          "A washable bed is easier to keep in a house with toddlers, where snacks, muddy paws, and nap time all land in the same spot.",
        query: "machine washable dog bed",
      },
    ],
  },
};

function slugFromGuideHref(href: string): string {
  const match = href.match(/\/guides\/([^/]+)\/?$/);
  if (!match) {
    throw new Error(`Guide href ${href} is not a /guides/<slug>/ address.`);
  }
  return match[1];
}

function slugFromPathname(pathname: string): string {
  const match = pathname.match(/\/guides\/([^/]+)\/?$/);
  if (!match) {
    throw new Error(`Path ${pathname} is not a Best Breeds For… guide.`);
  }
  return match[1];
}

function assertGuideGearCatalog(): void {
  const listed = new Set(guides.map((guide) => slugFromGuideHref(guide.href)));
  const catalogued = new Set(Object.keys(GUIDE_GEAR));

  for (const slug of listed) {
    if (!catalogued.has(slug)) {
      throw new Error(`Guide ${slug} has no gear picks. Every Best Breeds For… page needs ${GUIDE_GEAR_COUNT}.`);
    }
  }

  for (const slug of catalogued) {
    if (!listed.has(slug)) {
      throw new Error(`Gear picks exist for ${slug}, which is not in the guides list.`);
    }
    const section = GUIDE_GEAR[slug];
    if (section.items.length !== GUIDE_GEAR_COUNT) {
      throw new Error(`${slug} has ${section.items.length} gear picks. Every guide needs ${GUIDE_GEAR_COUNT}.`);
    }
    const ids = new Set(section.items.map((item) => item.id));
    const titles = new Set(section.items.map((item) => item.title));
    if (ids.size !== GUIDE_GEAR_COUNT || titles.size !== GUIDE_GEAR_COUNT) {
      throw new Error(`${slug} needs ${GUIDE_GEAR_COUNT} distinct gear picks.`);
    }
  }
}

assertGuideGearCatalog();

/** Three distinct, topic-matched gear picks for one Best Breeds For… page. */
export function guideGearFor(pathname: string): GuideGear {
  const slug = slugFromPathname(pathname);
  const section = GUIDE_GEAR[slug];
  if (!section) {
    throw new Error(`Guide ${slug} has no gear picks. Every Best Breeds For… page needs ${GUIDE_GEAR_COUNT}.`);
  }

  return {
    heading: section.heading,
    lede: section.lede,
    picks: section.items.map((item) => ({
      id: item.id,
      title: item.title,
      reason: item.reason,
      href: amazonSearchUrl(item.query),
    })),
  };
}
