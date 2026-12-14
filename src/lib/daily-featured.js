/**
 * Picks the three featured breeds for a local calendar day.
 *
 * The home page copies this file into the HTML and runs it in the
 * visitor's browser. It has no imports on purpose, so that copy can
 * run as a plain script. Do not add imports here.
 *
 * The seed is the visitor's local date. Everyone in the same time zone
 * gets the same three breeds, and the three change at local midnight.
 * A breed shown on one day is left out of the next day.
 */

const EPOCH_MS = Date.UTC(2020, 0, 1);
const MS_PER_DAY = 86400000;
// About 219 years after the epoch. Past this, a single day is still
// deterministic, but the page does not walk the whole gap.
const MAX_CHAIN_DAY = 80000;

/** Whole local calendar days since 1 Jan 2020. A DST change does not move it. */
export function localDayIndex(date) {
  const localMidnight = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.round((localMidnight - EPOCH_MS) / MS_PER_DAY);
}

// SplitMix32 finalizer. Nearby day numbers should not produce nearby streams.
function mixSeed(day) {
  let z = (day + 0x9e3779b9) | 0;
  z = Math.imul(z ^ (z >>> 16), 0x85ebca6b);
  z = Math.imul(z ^ (z >>> 13), 0xc2b2ae35);
  return (z ^ (z >>> 16)) >>> 0;
}

// Mulberry32. Same seed, same stream, in every browser. Not a crypto hash.
function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sortedUnique(pool) {
  const seen = new Set();
  const ids = [];
  for (const id of pool) {
    if (typeof id !== "string" || seen.has(id)) continue;
    seen.add(id);
    ids.push(id);
  }
  // Code-unit order, not localeCompare. Browser language must not change the pick.
  ids.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  return ids;
}

/**
 * Three breed ids for this day index. `pool` can be in any order.
 * The same pool and day always return the same three, in the same order.
 *
 * Day 0 is 1 Jan 2020. Each later day skips the breeds the day before
 * it actually showed, so the page walks that chain. One reused list
 * keeps the walk cheap enough to run while the home page loads.
 *
 * @param {readonly string[]} pool
 * @param {number} dayIndex
 * @param {number} [count]
 * @returns {string[]}
 */
export function pickFeatured(pool, dayIndex, count = 3) {
  const ids = sortedUnique(pool);
  const total = ids.length;
  const need = Math.min(count, total);
  if (need < 1 || !Number.isFinite(dayIndex)) return [];

  const target = Math.trunc(dayIndex);
  const canExclude = total >= need * 2;
  const inChain = target >= 0 && target <= MAX_CHAIN_DAY;
  const start = inChain ? 0 : target;

  // stamp[i] === banMark means that breed was shown yesterday.
  // banMark starts at 1 and stamps start at 0, so the first day bans nobody.
  const stamp = new Uint32Array(total);
  const bag = new Array(total);
  let banMark = 1;
  /** @type {number[]} */
  let pickedIndexes = [];

  for (let day = start; day <= target; day++) {
    let bagSize = 0;
    for (let i = 0; i < total; i++) {
      if (stamp[i] !== banMark) bag[bagSize++] = i;
    }

    const rng = mulberry32(mixSeed(day));
    pickedIndexes = [];
    const take = Math.min(need, bagSize);
    for (let n = 0; n < take; n++) {
      const at = Math.floor(rng() * bagSize);
      const index = bag[at];
      bag[at] = bag[--bagSize];
      pickedIndexes.push(index);
    }

    if (!canExclude) continue;
    banMark = banMark === 0xffffffff ? 1 : banMark + 1;
    if (banMark === 1) stamp.fill(0);
    for (let n = 0; n < pickedIndexes.length; n++) stamp[pickedIndexes[n]] = banMark;
  }

  const picked = [];
  for (let n = 0; n < pickedIndexes.length; n++) picked.push(ids[pickedIndexes[n]]);
  return picked;
}
