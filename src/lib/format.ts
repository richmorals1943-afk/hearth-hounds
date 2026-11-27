/** Format 55 and 80 with unit "lb" as "55–80 lb". A single value stays "30 lb". */
export function formatRange(min: number, max: number, unit: string): string {
  if (min === max) return `${min} ${unit}`;
  return `${min}–${max} ${unit}`;
}

/** Visitor-facing words for the goodWithKids yes/no field. */
export function kidsLabel(goodWithKids: boolean): string {
  return goodWithKids ? "Usually good with kids" : "Better with older kids";
}
