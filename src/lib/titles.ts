// The <title> BaseLayout prints is this string plus " · Dogbreed Facts".
// Search results show about 60 characters of that full title, so a long
// breed name drops the middle words instead of running off the end.

const SITE_SUFFIX = " · Dogbreed Facts";
const TITLE_LIMIT = 60;

const DETAILED = ": Size, Temperament & Care";
const SHORT = ": Size & Care";

/** Breed-page title, before BaseLayout adds the site name. */
export function breedPageTitle(name: string): string {
  const detailed = `${name}${DETAILED}`;
  if (detailed.length + SITE_SUFFIX.length <= TITLE_LIMIT) return detailed;

  const shorter = `${name}${SHORT}`;
  if (shorter.length + SITE_SUFFIX.length <= TITLE_LIMIT) return shorter;

  return name;
}
